"use client";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Character from "./Character";
import World from "./World";
import { sceneState, setReady } from "@/lib/state";
import { isReduced } from "@/lib/motion";

/** Camera follows the scroll pose with a little cursor parallax; key + rim lights travel with it. */
function Rig() {
  const lights = useRef<THREE.Group>(null!);
  useFrame(({ camera, size }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const p = sceneState.pose;
    const m = isReduced() || sceneState.mobile ? 0 : 1;
    const d = THREE.MathUtils.damp;
    camera.position.x = d(camera.position.x, p.camX + sceneState.mouse.x * 0.3 * m, 4, dt);
    camera.position.y = d(camera.position.y, p.camY + 0.35 + sceneState.mouse.y * 0.15 * m, 4, dt);
    // narrower-than-designed screens (portrait tablets): pull back so the set stays in frame
    const aspect = size.width / Math.max(1, size.height);
    const fit = sceneState.mobile ? 1 : THREE.MathUtils.clamp(1.6 / aspect, 1, 1.75);
    camera.position.z = d(camera.position.z, p.camZ * fit, 3, dt);
    camera.lookAt(camera.position.x * 0.15 + p.camX * 0.85, p.camY, 0);
    if (lights.current) lights.current.position.x = camera.position.x;
  });
  return (
    <group ref={lights}>
      {/* warm key from front-left */}
      <directionalLight position={[-3, 5, 5]} intensity={1.5} color="#F5F0E8" />
      {/* champagne rim from behind: separates the black character from the dark set */}
      <directionalLight position={[2.5, 3.5, -5]} intensity={2.6} color="#E8C98D" />
      <directionalLight position={[-4, 2, -4]} intensity={1.2} color="#D6A85F" />
      <spotLight position={[1.5, 6, 2]} angle={0.5} penumbra={1} intensity={10} distance={12} color="#F5F0E8" />
    </group>
  );
}

/** Walk-in on first load: the character starts off to the right and walks to the desk. */
function Intro({ start }: { start: boolean }) {
  const t = useRef(0);
  const done = useRef(false);
  useEffect(() => {
    if (!start) return;
    if (isReduced() || window.scrollY > 40) { sceneState.introOffset = 0; done.current = true; return; }
    sceneState.introOffset = sceneState.mobile ? 3.2 : 4.4;
  }, [start]);
  useFrame((_, dt) => {
    if (done.current || !start) return;
    t.current += Math.min(dt, 0.05);
    const k = Math.min(1, Math.max(0, (t.current - 0.25) / 3.0));
    const ease = k < 1 ? 1 - Math.pow(1 - k, 1.6) : 1;
    sceneState.introOffset = (sceneState.mobile ? 3.2 : 4.4) * (1 - ease);
    if (k >= 1 || window.scrollY > 40) { sceneState.introOffset = 0; done.current = true; }
  });
  return null;
}

function Shadows({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(() => { ref.current.position.x = sceneState.pose.charX + sceneState.introOffset; });
  return (
    <group ref={ref} position={[0, -1.495, 0]}>
      <ContactShadows frames={Infinity} resolution={mobile ? 256 : 512} scale={4} blur={2.4} opacity={0.75} far={2.2} color="#000000" />
    </group>
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e: unknown) { console.warn("3D asset failed to load", e); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Scene({ onLost, started }: { onLost: () => void; started: boolean }) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => { setMobile(mq.matches); sceneState.mobile = mq.matches; };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ fov: 38, position: [0, 0.35, 6.6], near: 0.1, far: 60 }}
      gl={{ antialias: !mobile, powerPreference: mobile ? "low-power" : "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onLost(); });
      }}
    >
      <color attach="background" args={["#111111"]} />
      <fog attach="fog" args={["#111111", 10, 26]} />
      <hemisphereLight args={["#F5F0E8", "#111111", 0.35]} />
      <ambientLight intensity={0.12} />
      {/* procedural studio reflections (no HDR download) */}
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={1.4} color="#F5F0E8" position={[0, 5, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#E8C98D" position={[-5, 2, -2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#D6A85F" position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} />
      </Environment>
      <Rig />
      <Boundary>
        <Suspense fallback={null}>
          <World mobile={mobile} />
          <group position={[0, -1.5, 0]}><Character /></group>
          <Shadows mobile={mobile} />
          <ReadySignal />
        </Suspense>
      </Boundary>
      <Intro start={started} />
    </Canvas>
  );
}

/** Mounted only once every suspended asset (model, textures) has loaded. */
function ReadySignal() {
  useEffect(() => { setReady(); }, []);
  return null;
}
