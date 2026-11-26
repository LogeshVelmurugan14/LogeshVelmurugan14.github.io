"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { PILLARS, SCENE_X, buildPoses, sceneState } from "@/lib/state";
import { isReduced } from "@/lib/motion";
import { showcase } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { SEAT_HEIGHT } from "./Character";

const GOLD = "#D6A85F";
const SOFT = "#E8C98D";
const IVORY = "#F5F0E8";
const INK = "#111111";
const FLOOR_Y = -1.5;
const POSES = buildPoses(false);

/* ───────────────────────── helpers */

function useFontsReady() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => live && setOk(true));
    const t = window.setTimeout(() => live && setOk(true), 1500);
    return () => { live = false; window.clearTimeout(t); };
  }, []);
  return ok;
}

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const c = cv.getContext("2d")!;
  draw(c);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const SANS = '"Manrope Variable", Manrope, system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';

function useScreenTextures() {
  const urls = useMemo(() => showcase.flatMap((p) => [p.images!.desktop!, p.images!.mobile ?? p.images!.desktop!]), []);
  const tex = useTexture(urls) as THREE.Texture[];
  useMemo(() => tex.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; }), [tex]);
  return showcase.map((_, i) => ({ desktop: tex[i * 2], mobile: tex[i * 2 + 1] }));
}

/** Gentle float, disabled for reduced motion. */
function Float({ children, speed = 1, amp = 0.06, phase = 0, ...props }: { children: React.ReactNode; speed?: number; amp?: number; phase?: number } & ThreeElements["group"]) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (isReduced()) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * speed + phase) * amp;
  });
  return <group {...props}><group ref={ref}>{children}</group></group>;
}

/** Thin gold rectangle outline. */
function GoldFrame({ w, h, t = 0.025, depth = 0.03, intensity = 0.4 }: { w: number; h: number; t?: number; depth?: number; intensity?: number }) {
  const mat = <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} emissive={GOLD} emissiveIntensity={intensity} />;
  return (
    <group>
      <mesh position={[0, h / 2, 0]}><boxGeometry args={[w + t, t, depth]} />{mat}</mesh>
      <mesh position={[0, -h / 2, 0]}><boxGeometry args={[w + t, t, depth]} />{mat}</mesh>
      <mesh position={[w / 2, 0, 0]}><boxGeometry args={[t, h + t, depth]} />{mat}</mesh>
      <mesh position={[-w / 2, 0, 0]}><boxGeometry args={[t, h + t, depth]} />{mat}</mesh>
    </group>
  );
}

/* ───────────────────────── environment */

function Floor() {
  const pool = useMemo(() => canvasTexture(512, 512, (c) => {
    const g = c.createRadialGradient(256, 256, 0, 256, 256, 256);
    g.addColorStop(0, "rgba(232,201,141,0.55)");
    g.addColorStop(0.35, "rgba(214,168,95,0.18)");
    g.addColorStop(1, "rgba(214,168,95,0)");
    c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  }), []);
  const pools = POSES.map((p) => p.charX);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[32, 0, -2]}>
        <planeGeometry args={[160, 30]} />
        <meshLambertMaterial color="#121212" />
      </mesh>
      {/* fine floor lines */}
      <gridHelper args={[160, 160, "#1d1b18", "#151413"]} position={[32, 0.002, -2]} />
      {pools.map((x, i) => (
        <mesh key={i} rotation-x={-Math.PI / 2} position={[x, 0.004, 0]}>
          <planeGeometry args={[5, 5]} />
          <meshBasicMaterial map={pool} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.32} />
        </mesh>
      ))}
    </group>
  );
}

/** Tall back wall with slim vertical light strips: gives the space depth and rhythm. */
function Backdrop({ mobile }: { mobile: boolean }) {
  const strips = useMemo(() => Array.from({ length: mobile ? 18 : 36 }, (_, i) => -8 + i * (mobile ? 5 : 2.6)), [mobile]);
  return (
    <group position={[0, 0, -7]}>
      <mesh position={[32, 6, 0]}><planeGeometry args={[170, 14]} /><meshStandardMaterial color="#151413" roughness={0.9} /></mesh>
      {strips.map((x, i) => (
        <mesh key={i} position={[x, 3.2, 0.02]}>
          <planeGeometry args={[0.02, 6.4]} />
          <meshBasicMaterial color={i % 4 === 0 ? GOLD : "#3a352d"} transparent opacity={i % 4 === 0 ? 0.55 : 0.5} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = -8 + Math.random() * 84;
      a[i * 3 + 1] = Math.random() * 4.5;
      a[i * 3 + 2] = -5 + Math.random() * 5;
    }
    return a;
  }, [count]);
  useFrame(({ clock }) => {
    if (isReduced()) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.12) * 0.2;
    ref.current.position.x = Math.sin(clock.elapsedTime * 0.05) * 0.3;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color={SOFT} size={0.022} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

/* ───────────────────────── 01 Hero: workstation */

function Laptop({ open = 1, screen, lidRef }: { open?: number; screen?: THREE.Texture; lidRef?: React.Ref<THREE.Group> }) {
  const body = <meshStandardMaterial color="#2b2a28" metalness={0.75} roughness={0.32} />;
  return (
    <group>
      <mesh position={[0, 0.009, 0]}><boxGeometry args={[0.42, 0.018, 0.29]} />{body}</mesh>
      <mesh position={[0, 0.019, 0.02]}><planeGeometry args={[0.36, 0.15]} /><meshStandardMaterial color="#151515" roughness={0.8} /></mesh>
      {/* lid hinges at the back edge (-z) */}
      <group ref={lidRef} position={[0, 0.018, -0.145]} rotation-x={-open * 1.85}>
        <group rotation-x={Math.PI / 2}>
          <mesh position={[0, 0.145, -0.006]}><boxGeometry args={[0.42, 0.29, 0.012]} />{body}</mesh>
          <mesh position={[0, 0.145, 0.001]}>
            <planeGeometry args={[0.39, 0.25]} />
            {screen ? <meshBasicMaterial map={screen} toneMapped={false} /> : <meshBasicMaterial color={SOFT} toneMapped={false} />}
          </mesh>
          {/* gold monogram on the lid back */}
          <mesh position={[0, 0.145, -0.0125]} rotation-y={Math.PI}><circleGeometry args={[0.03, 32]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} emissive={GOLD} emissiveIntensity={0.3} /></mesh>
        </group>
      </group>
    </group>
  );
}

function Workstation({ screens }: { screens: { desktop: THREE.Texture; mobile: THREE.Texture }[] }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % screens.length), 4200);
    return () => window.clearInterval(id);
  }, [screens.length]);
  const cur = screens[idx];
  const wood = <meshStandardMaterial color="#1d1b19" roughness={0.45} metalness={0.2} />;
  const metal = <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.35} />;
  const p = POSES[0];
  return (
    <group>
      {/* desk + chair are placed in the character's seated frame: +z = where it faces */}
      <group position={[p.charX, 0, 0]} rotation-y={p.charRot}>
        {/* desk */}
        <group position={[0, 0, 0.62]}>
          <mesh position={[0, 0.74, 0]}><boxGeometry args={[1.45, 0.04, 0.62]} />{wood}</mesh>
          <mesh position={[0, 0.719, 0.311]}><boxGeometry args={[1.45, 0.006, 0.006]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} emissive={GOLD} emissiveIntensity={0.5} /></mesh>
          {[-0.68, 0.68].map((x) => (
            <mesh key={x} position={[x, 0.36, 0]}><boxGeometry args={[0.04, 0.72, 0.56]} />{metal}</mesh>
          ))}
          <group position={[0, 0.76, -0.02]} rotation-y={Math.PI}>
            <Laptop screen={cur.desktop} />
          </group>
          {/* lamp */}
          <group position={[0.55, 0.76, 0.1]}>
            <mesh position={[0, 0.01, 0]}><cylinderGeometry args={[0.07, 0.08, 0.02, 24]} />{metal}</mesh>
            <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.008, 0.4, 8]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} /></mesh>
            <mesh position={[-0.06, 0.4, 0]} rotation-z={0.9}><coneGeometry args={[0.07, 0.12, 24, 1, true]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} side={THREE.DoubleSide} /></mesh>
            <pointLight position={[-0.1, 0.36, 0]} color={SOFT} intensity={2.2} distance={2.4} decay={1.6} />
          </group>
          {/* mug */}
          <mesh position={[-0.5, 0.81, 0.08]}><cylinderGeometry args={[0.04, 0.035, 0.1, 20]} /><meshStandardMaterial color={IVORY} roughness={0.5} /></mesh>
        </group>
        {/* chair */}
        <group position={[0, 0, -0.06]}>
          <mesh position={[0, SEAT_HEIGHT - 0.03, 0]}><boxGeometry args={[0.5, 0.06, 0.48]} /><meshStandardMaterial color="#181818" roughness={0.7} /></mesh>
          <mesh position={[0, SEAT_HEIGHT + 0.33, -0.25]} rotation-x={-0.1}><boxGeometry args={[0.46, 0.6, 0.05]} /><meshStandardMaterial color="#181818" roughness={0.7} /></mesh>
          <mesh position={[0, (SEAT_HEIGHT - 0.06) / 2 + 0.05, 0]}><cylinderGeometry args={[0.025, 0.025, SEAT_HEIGHT - 0.1, 10]} />{metal}</mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[Math.sin((i / 5) * Math.PI * 2) * 0.16, 0.04, Math.cos((i / 5) * Math.PI * 2) * 0.16]} rotation-y={(i / 5) * Math.PI * 2}>
              <boxGeometry args={[0.03, 0.03, 0.32]} />{metal}
            </mesh>
          ))}
        </group>
      </group>

      {/* floating desktop + mobile mockups showing real client sites */}
      <Float position={[p.charX + 1.25, 1.85, -2.1]} rotation-y={-0.22} speed={0.7} amp={0.05}>
        <mesh position={[0, 0, -0.03]}><boxGeometry args={[2.36, 1.5, 0.05]} /><meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.35} /></mesh>
        <mesh><planeGeometry args={[2.24, 1.4]} /><meshBasicMaterial map={cur.desktop} toneMapped={false} /></mesh>
        <group position={[0, 0, 0.005]}><GoldFrame w={2.36} h={1.5} t={0.012} depth={0.012} intensity={0.6} /></group>
      </Float>
      <Float position={[p.charX + 1.55, 1.3, -0.95]} rotation-y={-0.35} speed={0.9} amp={0.07} phase={1.3}>
        <mesh position={[0, 0, -0.02]}><boxGeometry args={[0.44, 0.9, 0.035]} /><meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.35} /></mesh>
        <mesh><planeGeometry args={[0.4, 0.84]} /><meshBasicMaterial map={cur.mobile} toneMapped={false} /></mesh>
        <group position={[0, 0, 0.004]}><GoldFrame w={0.44} h={0.9} t={0.008} depth={0.008} intensity={0.6} /></group>
      </Float>
    </group>
  );
}

/* ───────────────────────── 02 About: presentation board with the real portrait */

function Presentation({ fonts }: { fonts: boolean }) {
  const photo = useTexture(site.portrait) as THREE.Texture;
  useMemo(() => { photo.colorSpace = THREE.SRGBColorSpace; }, [photo]);
  const plate = useMemo(() => canvasTexture(1024, 300, (c) => {
    c.fillStyle = INK; c.fillRect(0, 0, 1024, 300);
    c.fillStyle = GOLD; c.font = `500 34px ${MONO}`; c.fillText("01 — ABOUT", 56, 78);
    c.fillStyle = IVORY; c.font = `800 82px ${SANS}`; c.fillText("LOGESH", 56, 172);
    c.fillStyle = GOLD; c.fillText("VELMURUGAN", 56, 252);
  }), [fonts]); // eslint-disable-line react-hooks/exhaustive-deps
  const x = POSES[1].charX - 1.25;
  return (
    <group position={[x, 0, -0.55]} rotation-y={0.4}>
      {/* easel legs */}
      {[-0.45, 0.45].map((dx) => (
        <mesh key={dx} position={[dx, 0.95, -0.05]} rotation-z={dx > 0 ? -0.06 : 0.06}><boxGeometry args={[0.03, 1.9, 0.03]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} /></mesh>
      ))}
      <Float speed={0.6} amp={0.03}>
        <group position={[0, 1.95, 0]}>
          <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.2, 1.3, 0.04]} /><meshBasicMaterial color="#EFE9DF" toneMapped={false} /></mesh>
          <mesh position={[0, 0.02, 0.001]}><planeGeometry args={[1.1, 1.1]} /><meshBasicMaterial map={photo} transparent toneMapped={false} /></mesh>
          <GoldFrame w={1.2} h={1.3} t={0.02} />
        </group>
        <mesh position={[0, 1.0, 0.02]}><planeGeometry args={[1.2, 0.35]} /><meshBasicMaterial map={plate} toneMapped={false} /></mesh>
      </Float>
    </group>
  );
}

/* ───────────────────────── 03 Skills: floating tiles the character points at */

const TILE_POS: [number, number, number][] = [
  [0.8, 2.85, -0.6], [2.0, 3.1, -0.95], [0.65, 1.8, -0.35], [1.85, 2.05, -0.7],
];

function SkillTiles({ fonts }: { fonts: boolean }) {
  const base = POSES[2].charX;
  const textures = useMemo(() => skillGroups.map((g, i) => canvasTexture(640, 400, (c) => {
    c.fillStyle = "#1A1918"; c.fillRect(0, 0, 640, 400);
    c.strokeStyle = "rgba(214,168,95,0.6)"; c.lineWidth = 3; c.strokeRect(1.5, 1.5, 637, 397);
    c.fillStyle = GOLD; c.font = `500 26px ${MONO}`; c.fillText(`0${i + 1} — ${g.title.toUpperCase()}`, 36, 64);
    c.fillStyle = IVORY; c.font = `700 40px ${SANS}`;
    g.items.forEach((it, k) => c.fillText(it, 36 + (k % 2) * 290, 140 + Math.floor(k / 2) * 66));
  })), [fonts]); // eslint-disable-line react-hooks/exhaustive-deps
  const refs = useRef<(THREE.Group | null)[]>([]);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  useMemo(() => {
    sceneState.targets.skills = TILE_POS.map(([x, y, z]) => [base + x, y + FLOOR_Y, z]);
  }, [base]);
  useFrame(({ clock }, dt) => {
    const reduced = isReduced();
    // auto-cycle through tiles while nothing is hovered
    const auto = Math.floor(clock.elapsedTime / 2.6) % TILE_POS.length;
    const active = sceneState.scene === 2 ? (sceneState.activeSkill >= 0 ? sceneState.activeSkill : auto) : -1;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const on = i === active;
      g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, on ? 1.1 : 1, 6, dt));
      g.position.y = TILE_POS[i][1] + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.8 + i * 1.7) * 0.05);
      const m = mats.current[i];
      if (m) m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, on ? 1.2 : 0.15, 6, dt);
    });
    sceneState.autoSkill = auto;
  });
  return (
    <group position={[base, 0, 0]}>
      {skillGroups.map((g, i) => (
        <group key={g.id} ref={(r) => { refs.current[i] = r; }} position={TILE_POS[i]} rotation-y={-0.22}>
          <mesh><planeGeometry args={[1.08, 0.675]} /><meshBasicMaterial map={textures[i]} toneMapped={false} /></mesh>
          <mesh position={[0, 0, -0.012]}>
            <boxGeometry args={[1.12, 0.715, 0.015]} />
            <meshStandardMaterial ref={(m) => { mats.current[i] = m; }} color="#111" emissive={GOLD} emissiveIntensity={0.15} metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ───────────────────────── 04 Projects: big display + laptop that opens */

function ProjectStage({ screens }: { screens: { desktop: THREE.Texture; mobile: THREE.Texture }[] }) {
  const lid = useRef<THREE.Group>(null!);
  const open = useRef(0);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null!);
  const phoneMat = useRef<THREE.MeshBasicMaterial>(null!);
  const laptopMat = useRef<THREE.MeshBasicMaterial | null>(null);
  const cx = SCENE_X[3];
  const display: [number, number, number] = [cx + 0.95, 2.05, -1.7];
  useMemo(() => { sceneState.targets.display = [display[0], display[1] + FLOOR_Y, display[2]]; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    const want = sceneState.scene === 3 ? 1 : 0;
    open.current = isReduced() ? want : THREE.MathUtils.damp(open.current, want, 2.2, dt);
    if (lid.current) lid.current.rotation.x = -0.05 - open.current * 1.8;
    const s = screens[sceneState.activeProject % screens.length] ?? screens[0];
    if (screenMat.current && screenMat.current.map !== s.desktop) { screenMat.current.map = s.desktop; screenMat.current.needsUpdate = true; }
    if (phoneMat.current && phoneMat.current.map !== s.mobile) { phoneMat.current.map = s.mobile; phoneMat.current.needsUpdate = true; }
    if (laptopMat.current && laptopMat.current.map !== s.desktop) { laptopMat.current.map = s.desktop; laptopMat.current.needsUpdate = true; }
  });
  return (
    <group>
      <group position={display} rotation-y={-0.12}>
        <mesh position={[0, 0, -0.04]}><boxGeometry args={[3.3, 2.02, 0.06]} /><meshStandardMaterial color="#141414" metalness={0.6} roughness={0.35} /></mesh>
        <mesh><planeGeometry args={[3.2, 2.0]} /><meshBasicMaterial ref={screenMat} map={screens[0].desktop} toneMapped={false} /></mesh>
        <group position={[0, 0, 0.005]}><GoldFrame w={3.3} h={2.08} t={0.014} depth={0.012} intensity={0.7} /></group>
        {/* stand */}
        <mesh position={[0, -1.32, -0.06]}><boxGeometry args={[0.06, 0.6, 0.06]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} /></mesh>
        <mesh position={[0, -1.6, -0.06]}><boxGeometry args={[0.9, 0.03, 0.4]} /><meshStandardMaterial color="#1c1c1c" metalness={0.6} roughness={0.35} /></mesh>
      </group>
      <Float position={[cx + 2.65, 1.75, -1.2]} rotation-y={-0.35} speed={0.9} amp={0.06}>
        <mesh position={[0, 0, -0.02]}><boxGeometry args={[0.5, 1.02, 0.035]} /><meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.35} /></mesh>
        <mesh><planeGeometry args={[0.46, 0.96]} /><meshBasicMaterial ref={phoneMat} map={screens[0].mobile} toneMapped={false} /></mesh>
        <group position={[0, 0, 0.004]}><GoldFrame w={0.5} h={1.02} t={0.008} depth={0.008} intensity={0.6} /></group>
      </Float>
      {/* pedestal with a laptop that opens when the scene is reached */}
      <group position={[cx + 1.75, 0, 0.35]} rotation-y={-0.5}>
        <mesh position={[0, 0.45, 0]}><boxGeometry args={[0.55, 0.9, 0.42]} /><meshStandardMaterial color="#191817" roughness={0.5} metalness={0.3} /></mesh>
        <mesh position={[0, 0.902, 0]}><boxGeometry args={[0.56, 0.006, 0.43]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} emissive={GOLD} emissiveIntensity={0.4} /></mesh>
        <group position={[0, 0.905, 0.02]}>
          <LaptopOpen lidRef={lid} matRef={laptopMat} tex={screens[0].desktop} />
        </group>
      </group>
    </group>
  );
}

function LaptopOpen({ lidRef, matRef, tex }: { lidRef: React.Ref<THREE.Group>; matRef: React.MutableRefObject<THREE.MeshBasicMaterial | null>; tex: THREE.Texture }) {
  const body = <meshStandardMaterial color="#2b2a28" metalness={0.75} roughness={0.32} />;
  return (
    <group>
      <mesh position={[0, 0.009, 0]}><boxGeometry args={[0.42, 0.018, 0.29]} />{body}</mesh>
      <group ref={lidRef} position={[0, 0.018, -0.145]} rotation-x={-0.05}>
        <group rotation-x={Math.PI / 2}>
          <mesh position={[0, 0.145, -0.006]}><boxGeometry args={[0.42, 0.29, 0.012]} />{body}</mesh>
          <mesh position={[0, 0.145, 0.001]}><planeGeometry args={[0.39, 0.25]} /><meshBasicMaterial ref={(m) => { matRef.current = m; }} map={tex} toneMapped={false} /></mesh>
        </group>
      </group>
    </group>
  );
}

/* ───────────────────────── 05 Experience: timeline monoliths */

function Timeline({ fonts }: { fonts: boolean }) {
  const refs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const textures = useMemo(() => experience.map((m, i) => canvasTexture(512, 768, (c) => {
    c.fillStyle = "#171615"; c.fillRect(0, 0, 512, 768);
    c.fillStyle = GOLD; c.font = `500 28px ${MONO}`; c.fillText(`0${i + 1}`, 44, 78);
    c.fillStyle = IVORY; c.font = `800 120px ${SANS}`; c.fillText(m.year, 40, 250);
    c.fillStyle = "#A6A29C"; c.font = `500 30px ${SANS}`;
    const words = m.title.split(" "); let line = ""; let y = 340;
    words.forEach((w) => { const t = line ? line + " " + w : w; if (c.measureText(t).width > 420) { c.fillText(line, 44, y); line = w; y += 42; } else line = t; });
    c.fillText(line, 44, y);
    c.fillStyle = GOLD; c.fillRect(44, 700, 120, 4);
  })), [fonts]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((_, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const on = sceneState.scene === 4 && sceneState.expIndex >= i;
      m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, on ? (sceneState.expIndex === i ? 0.22 : 0.05) : 0.0, 5, dt);
    });
  });
  return (
    <group>
      {PILLARS.map((x, i) => (
        <group key={x} position={[x, 0, -2.1]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[1.0, 2.4, 0.22]} />
            <meshStandardMaterial ref={(m) => { refs.current[i] = m; }} color="#121212" emissive={GOLD} emissiveIntensity={0.05} metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 1.25, 0.112]}><planeGeometry args={[0.9, 1.35]} /><meshBasicMaterial map={textures[i]} toneMapped={false} /></mesh>
        </group>
      ))}
      {/* the path */}
      <mesh position={[(PILLARS[0] + PILLARS[3]) / 2 - 1, 0.006, 0.2]}><boxGeometry args={[PILLARS[3] - PILLARS[0] + 6, 0.004, 0.03]} /><meshBasicMaterial color={GOLD} toneMapped={false} /></mesh>
      {PILLARS.map((x) => (
        <mesh key={x} rotation-x={-Math.PI / 2} position={[x, 0.008, 0.2]}><ringGeometry args={[0.08, 0.11, 32]} /><meshBasicMaterial color={GOLD} toneMapped={false} /></mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── 06 Contact: light portal */

function Portal() {
  const x = POSES[5].charX;
  return (
    <group position={[x, 0, -1.4]}>
      <group position={[0, 1.6, 0]}><GoldFrame w={2.1} h={3.2} t={0.03} depth={0.04} intensity={1.1} /></group>
      <mesh position={[0, 1.6, -0.05]}><planeGeometry args={[2.1, 3.2]} /><meshBasicMaterial color="#1a1712" /></mesh>
      <pointLight position={[0, 2.2, 0.8]} color={SOFT} intensity={3} distance={5} decay={1.5} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.008, 1.4]}><ringGeometry args={[0.95, 0.98, 96]} /><meshBasicMaterial color={GOLD} toneMapped={false} /></mesh>
    </group>
  );
}

export default function World({ mobile }: { mobile: boolean }) {
  const fonts = useFontsReady();
  const screens = useScreenTextures();
  return (
    <group position={[0, FLOOR_Y, 0]}>
      <Floor />
      <Backdrop mobile={mobile} />
      <Dust count={mobile ? 90 : 260} />
      <Workstation screens={screens} />
      <Presentation fonts={fonts} />
      <SkillTiles fonts={fonts} />
      <ProjectStage screens={screens} />
      <Timeline fonts={fonts} />
      <Portal />
    </group>
  );
}
