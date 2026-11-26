"use client";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Action, REST_ACTIONS, sceneState } from "@/lib/state";
import { isReduced } from "@/lib/motion";

/** Put your Mixamo/Blender export here (see README). */
export const CHARACTER_URL = "/models/character.glb";
/** Map our actions to the clip names inside YOUR glb. Edit to match. */
const GLB_CLIPS: Record<Action, string> = { idle: "idle", walk: "walk", type: "type", point: "point", wave: "wave" };

type Driver = { prevX: number; walking: boolean };

/** Moves/rotates/scales the character root from the scroll-driven pose and decides the current action. */
function driveRoot(g: THREE.Group, dt: number, st: Driver): Action {
  const p = sceneState.pose;
  const v = dt > 0 ? Math.abs(p.charX - st.prevX) / dt : 0;
  st.prevX = p.charX;
  st.walking = st.walking ? v > 0.08 : v > 0.35; // hysteresis so it doesn't flicker
  g.position.x = p.charX;
  g.rotation.y = THREE.MathUtils.damp(g.rotation.y, st.walking ? Math.PI / 2 : p.charRot, 6, dt);
  g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, p.charScale, 5, dt));
  const rest = REST_ACTIONS[sceneState.scene] ?? "idle";
  return st.walking && !isReduced() ? "walk" : rest;
}

export default function Character() {
  const [hasGlb, setHasGlb] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    fetch(CHARACTER_URL, { method: "HEAD" })
      .then((r) => live && setHasGlb(r.ok && !(r.headers.get("content-type") || "").includes("text/html")))
      .catch(() => live && setHasGlb(false));
    return () => { live = false; };
  }, []);
  if (hasGlb === null) return null;
  return hasGlb ? <GlbCharacter /> : <ProceduralCharacter />;
}

/* ───────────────────────── Real model (used automatically when /public/models/character.glb exists) */
function GlbCharacter() {
  const root = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(CHARACTER_URL);
  const { actions } = useAnimations(animations, root);
  const st = useRef<Driver>({ prevX: sceneState.pose.charX, walking: false });
  const current = useRef<THREE.AnimationAction | null>(null);

  useEffect(() => () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((mat) => mat?.dispose());
      }
    });
  }, [scene]);

  useFrame((_, dt) => {
    const action = driveRoot(root.current, dt, st.current);
    const next = actions[GLB_CLIPS[action]] ?? actions[GLB_CLIPS.idle] ?? Object.values(actions)[0];
    if (next && current.current !== next) {
      current.current?.fadeOut(0.3);
      next.reset().fadeIn(0.3).play();
      current.current = next;
    }
  });

  return <group ref={root}><primitive object={scene} /></group>;
}

/* ───────────────────────── PLACEHOLDER procedural figure.
   Shown only until you add a real GLB. It exists so every scroll scene can be tested honestly. */
const GOLD = "#D6A85F";
const SKIN = "#E9D9C3";
const COAT = "#2a2a2a";

function ProceduralCharacter() {
  const root = useRef<THREE.Group>(null!);
  const hips = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const armL = useRef<THREE.Group>(null!);
  const armR = useRef<THREE.Group>(null!);
  const foreL = useRef<THREE.Group>(null!);
  const foreR = useRef<THREE.Group>(null!);
  const legL = useRef<THREE.Group>(null!);
  const legR = useRef<THREE.Group>(null!);
  const kneeL = useRef<THREE.Group>(null!);
  const kneeR = useRef<THREE.Group>(null!);
  const st = useRef<Driver>({ prevX: sceneState.pose.charX, walking: false });

  useFrame(({ clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const t = clock.elapsedTime;
    const amp = isReduced() ? 0 : 1;
    const action = driveRoot(root.current, dt, st.current);
    const d = THREE.MathUtils.damp;
    const k = 9;

    // targets
    let hipsY = 0.95, hipsZ = 0, lean = 0;
    let lLeg = 0, rLeg = 0, lKnee = 0, rKnee = 0;
    let lArmX = 0.04, rArmX = 0.04, lArmZ = -0.12, rArmZ = 0.12;
    let lFore = -0.15, rFore = -0.15, rForeZ = 0;
    let headX = 0, headY = 0;

    if (action === "idle") {
      hipsY += Math.sin(t * 1.6) * 0.006 * amp;
    } else if (action === "walk") {
      const s = Math.sin(t * 7);
      lLeg = -s * 0.65; rLeg = s * 0.65;
      lKnee = Math.max(0, s) * 0.9; rKnee = Math.max(0, -s) * 0.9;
      lArmX = s * 0.5; rArmX = -s * 0.5; lFore = -0.4; rFore = -0.4;
      hipsY -= Math.abs(s) * 0.03; lean = 0.08;
    } else if (action === "type") {
      hipsY = 0.5; hipsZ = -0.08; lean = 0.05;
      lLeg = rLeg = -Math.PI / 2; lKnee = rKnee = Math.PI / 2;
      lArmX = rArmX = -0.5; lArmZ = -0.05; rArmZ = 0.05;
      lFore = -1.2 + Math.sin(t * 14) * 0.06 * amp;
      rFore = -1.2 + Math.sin(t * 13 + 1) * 0.06 * amp;
      headX = 0.15;
    } else if (action === "point") {
      rArmX = -1.45; rArmZ = 0.12; rFore = -0.1;
      hipsY += Math.sin(t * 1.4) * 0.005 * amp;
    } else if (action === "wave") {
      rArmX = 0; rArmZ = 2.5; rFore = 0; rForeZ = 0.4 + Math.sin(t * 8) * 0.45 * amp;
      hipsY += Math.sin(t * 1.6) * 0.006 * amp;
    }

    if (action === "idle" || action === "wave" || action === "point") {
      headY = THREE.MathUtils.clamp(sceneState.mouse.x * 0.5, -0.5, 0.5) * amp;
      headX = -sceneState.mouse.y * 0.2 * amp;
    }

    const set = (g: THREE.Group, x?: number, y?: number, z?: number) => {
      if (x !== undefined) g.rotation.x = d(g.rotation.x, x, k, dt);
      if (y !== undefined) g.rotation.y = d(g.rotation.y, y, k, dt);
      if (z !== undefined) g.rotation.z = d(g.rotation.z, z, k, dt);
    };
    hips.current.position.y = d(hips.current.position.y, hipsY, k, dt);
    hips.current.position.z = d(hips.current.position.z, hipsZ, k, dt);
    set(hips.current, lean);
    set(legL.current, lLeg); set(legR.current, rLeg);
    set(kneeL.current, lKnee); set(kneeR.current, rKnee);
    set(armL.current, lArmX, undefined, lArmZ); set(armR.current, rArmX, undefined, rArmZ);
    set(foreL.current, lFore); set(foreR.current, rFore, undefined, rForeZ);
    set(head.current, headX, headY);
  });

  const cloth = <meshStandardMaterial color={COAT} roughness={0.65} />;
  const skin = <meshStandardMaterial color={SKIN} roughness={0.7} />;
  const gold = <meshStandardMaterial color={GOLD} roughness={0.35} metalness={0.7} />;

  const Arm = ({ side, arm, fore }: { side: 1 | -1; arm: React.RefObject<THREE.Group>; fore: React.RefObject<THREE.Group> }) => (
    <group ref={arm} position={[0.3 * side, 0.62, 0]}>
      <mesh position={[0, -0.17, 0]}><capsuleGeometry args={[0.065, 0.22, 4, 8]} />{cloth}</mesh>
      <group ref={fore} position={[0, -0.34, 0]}>
        <mesh position={[0, -0.16, 0]}><capsuleGeometry args={[0.055, 0.2, 4, 8]} />{cloth}</mesh>
        <mesh position={[0, -0.34, 0]}><sphereGeometry args={[0.06, 12, 12]} />{skin}</mesh>
      </group>
    </group>
  );
  const Leg = ({ side, leg, knee }: { side: 1 | -1; leg: React.RefObject<THREE.Group>; knee: React.RefObject<THREE.Group> }) => (
    <group ref={leg} position={[0.11 * side, 0, 0]}>
      <mesh position={[0, -0.22, 0]}><capsuleGeometry args={[0.085, 0.28, 4, 8]} />{cloth}</mesh>
      <group ref={knee} position={[0, -0.45, 0]}>
        <mesh position={[0, -0.22, 0]}><capsuleGeometry args={[0.07, 0.28, 4, 8]} />{cloth}</mesh>
        <mesh position={[0, -0.45, 0.06]}><boxGeometry args={[0.12, 0.06, 0.26]} />{gold}</mesh>
      </group>
    </group>
  );

  return (
    <group ref={root} userData={{ placeholder: true }}>
      <group ref={hips} position={[0, 0.95, 0]}>
        <mesh position={[0, 0.32, 0]}><capsuleGeometry args={[0.2, 0.45, 6, 12]} />{cloth}</mesh>
        <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.215, 0.215, 0.05, 20]} />{gold}</mesh>
        <group ref={head} position={[0, 0.98, 0]}>
          <mesh><sphereGeometry args={[0.2, 24, 24]} />{skin}</mesh>
          <mesh position={[0, 0.07, -0.03]} scale={[1.05, 0.8, 1.05]}><sphereGeometry args={[0.2, 20, 20]} /><meshStandardMaterial color="#1a1a1a" roughness={0.8} /></mesh>
          <mesh position={[-0.07, 0.0, 0.18]}><sphereGeometry args={[0.022, 8, 8]} /><meshBasicMaterial color="#111" /></mesh>
          <mesh position={[0.07, 0.0, 0.18]}><sphereGeometry args={[0.022, 8, 8]} /><meshBasicMaterial color="#111" /></mesh>
        </group>
        <Arm side={-1} arm={armL} fore={foreL} />
        <Arm side={1} arm={armR} fore={foreR} />
        <Leg side={-1} leg={legL} knee={kneeL} />
        <Leg side={1} leg={legR} knee={kneeR} />
      </group>
    </group>
  );
}
