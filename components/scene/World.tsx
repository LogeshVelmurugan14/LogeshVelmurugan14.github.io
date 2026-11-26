"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PILLARS, SCENE_X, sceneState } from "@/lib/state";
import { isReduced } from "@/lib/motion";

const GOLD = "#D6A85F";
const SOFT = "#E8C98D";
const DARK = "#1C1C1C";

function Ring({ x, r }: { x: number; r: number }) {
  return (
    <mesh position={[x, 0.01, 0]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[r - 0.03, r, 64]} />
      <meshBasicMaterial color={GOLD} transparent opacity={0.8} />
    </mesh>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = -6 + Math.random() * 82;
      a[i * 3 + 1] = Math.random() * 5;
      a[i * 3 + 2] = -4 + Math.random() * 3.5;
    }
    return a;
  }, [count]);
  useFrame(({ clock }) => {
    if (isReduced()) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.15) * 0.25;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={SOFT} size={0.03} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

/** Desk, chair and laptop for the About scene (character sits at SCENE_X[1] - 2.3). */
function Desk({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0.45, 0.78, 0]}><boxGeometry args={[1.2, 0.06, 0.9]} /><meshStandardMaterial color="#2c2c2c" roughness={0.6} /></mesh>
      {[-0.1, 1.0].map((dx) => [-0.35, 0.35].map((dz) => (
        <mesh key={`${dx}${dz}`} position={[dx + 0.05, 0.38, dz]}><boxGeometry args={[0.05, 0.76, 0.05]} /><meshStandardMaterial color="#222" /></mesh>
      )))}
      {/* laptop base + screen, screen faces -x toward the seated character */}
      <mesh position={[0.45, 0.83, 0]}><boxGeometry args={[0.5, 0.02, 0.35]} /><meshStandardMaterial color="#3a3a3a" metalness={0.5} roughness={0.4} /></mesh>
      <group position={[0.68, 0.84, 0]} rotation={[0, 0, 0.35]}>
        <mesh position={[0, 0.22, 0]}><boxGeometry args={[0.02, 0.44, 0.35]} /><meshStandardMaterial color="#3a3a3a" metalness={0.5} roughness={0.4} /></mesh>
        <mesh position={[-0.012, 0.22, 0]}><boxGeometry args={[0.004, 0.38, 0.3]} /><meshBasicMaterial color={SOFT} /></mesh>
      </group>
      <pointLight position={[0.3, 1.3, 0]} color={GOLD} intensity={1.2} distance={3} />
      {/* chair */}
      <mesh position={[-0.4, 0.46, 0]}><boxGeometry args={[0.5, 0.06, 0.5]} /><meshStandardMaterial color={DARK} /></mesh>
      <mesh position={[-0.65, 0.76, 0]}><boxGeometry args={[0.05, 0.6, 0.5]} /><meshStandardMaterial color={DARK} /></mesh>
      <mesh position={[-0.4, 0.22, 0]}><cylinderGeometry args={[0.03, 0.03, 0.4, 8]} /><meshStandardMaterial color="#222" /></mesh>
    </group>
  );
}

const SKILL_SHAPES: { pos: [number, number, number]; geo: "ico" | "octa" | "knot" | "dodeca" }[] = [
  { pos: [18.1, 3.5, -0.2], geo: "ico" },
  { pos: [18.85, 3.0, 0], geo: "octa" },
  { pos: [18.85, 2.05, 0.3], geo: "knot" },
  { pos: [18.2, 2.6, -0.3], geo: "dodeca" },
];

function SkillShapes() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }, dt) => {
    const reduced = isReduced();
    refs.current.forEach((m, i) => {
      if (!m) return;
      if (!reduced) { m.rotation.x += dt * 0.3 * (i + 1) * 0.5; m.rotation.y += dt * 0.4; }
      const target = sceneState.activeSkill === i ? 1.6 : 1;
      m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, target, 6, dt));
      m.position.y = SKILL_SHAPES[i].pos[1] + (reduced ? 0 : Math.sin(clock.elapsedTime + i) * 0.08);
    });
  });
  return (
    <group>
      {SKILL_SHAPES.map((s, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} position={s.pos}>
          {s.geo === "ico" && <icosahedronGeometry args={[0.28, 0]} />}
          {s.geo === "octa" && <octahedronGeometry args={[0.28, 0]} />}
          {s.geo === "knot" && <torusKnotGeometry args={[0.18, 0.06, 64, 8]} />}
          {s.geo === "dodeca" && <dodecahedronGeometry args={[0.26, 0]} />}
          <meshStandardMaterial color={GOLD} wireframe={i % 2 === 0} metalness={0.8} roughness={0.3} emissive={GOLD} emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function Frames() {
  const frames = [
    { x: 28.4, y: 2.6, r: 0.15 }, { x: 30.2, y: 3.2, r: -0.1 }, { x: 31.6, y: 2.4, r: 0.2 },
  ];
  return (
    <group position={[0, 0, -1.6]}>
      {frames.map((f, i) => (
        <group key={i} position={[f.x, f.y, 0]} rotation={[0, f.r, 0]}>
          <mesh><boxGeometry args={[1.5, 0.95, 0.04]} /><meshStandardMaterial color={DARK} roughness={0.5} /></mesh>
          <mesh position={[0, 0, 0.025]}><planeGeometry args={[1.38, 0.83]} /><meshStandardMaterial color="#222" emissive={GOLD} emissiveIntensity={0.08} /></mesh>
          <lineSegments position={[0, 0, 0.03]}>
            <edgesGeometry args={[new THREE.PlaneGeometry(1.5, 0.95)]} />
            <lineBasicMaterial color={GOLD} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
}

function Pillars() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      const on = sceneState.expIndex === i && sceneState.scene === 4;
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, on ? 0.9 : 0.05, 5, dt);
    });
  });
  return (
    <group>
      {PILLARS.map((x, i) => (
        <mesh key={x} ref={(m) => { refs.current[i] = m; }} position={[x, 0.7, -2.2]}>
          <boxGeometry args={[0.35, 1.4, 0.35]} />
          <meshStandardMaterial color={DARK} emissive={GOLD} emissiveIntensity={0.05} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[47.5, 0.02, 0]}><boxGeometry args={[22, 0.02, 0.08]} /><meshBasicMaterial color={GOLD} /></mesh>
    </group>
  );
}

export default function World({ mobile }: { mobile: boolean }) {
  return (
    <group position={[0, -1.5, 0]}>
      <gridHelper args={[130, 130, "#D6A85F", "#2a2a2a"]} position={[32, 0, 0]} />
      <Particles count={mobile ? 120 : 420} />
      <Ring x={SCENE_X[0] + 1.9} r={1.1} />
      <Desk x={SCENE_X[1] - 2.3 + 0.35} />
      <SkillShapes />
      <Frames />
      <Pillars />
      <Ring x={SCENE_X[5] + 1.9} r={1.1} />
    </group>
  );
}
