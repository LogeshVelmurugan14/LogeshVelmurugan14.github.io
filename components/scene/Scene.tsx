"use client";
import { Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Character from "./Character";
import World from "./World";
import { sceneState, setReady } from "@/lib/state";
import { isReduced } from "@/lib/motion";

function Rig() {
  useFrame(({ camera }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const p = sceneState.pose;
    const m = isReduced() || sceneState.mobile ? 0 : 1;
    const d = THREE.MathUtils.damp;
    camera.position.x = d(camera.position.x, p.camX + sceneState.mouse.x * 0.35 * m, 4, dt);
    camera.position.y = d(camera.position.y, p.camY + 0.2 + sceneState.mouse.y * 0.2 * m, 4, dt);
    camera.position.z = d(camera.position.z, p.camZ, 3, dt);
    camera.lookAt(p.camX, p.camY, 0);
  });
  return null;
}

export default function Scene({ onLost }: { onLost: () => void }) {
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
      camera={{ fov: 40, position: [0, 0.2, 6.5] }}
      gl={{ antialias: !mobile, powerPreference: mobile ? "low-power" : "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onLost(); });
        setReady();
      }}
    >
      <color attach="background" args={["#111111"]} />
      <fog attach="fog" args={["#111111", 9, 24]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#F5F0E8" />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#D6A85F" />
      <Rig />
      <World mobile={mobile} />
      <group position={[0, -1.5, 0]}>
        <Suspense fallback={null}><Character /></Suspense>
      </group>
    </Canvas>
  );
}
