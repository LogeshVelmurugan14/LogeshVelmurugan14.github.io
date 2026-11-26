"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Action, REST_ACTIONS, sceneState } from "@/lib/state";
import { isReduced } from "@/lib/motion";

/**
 * The portfolio character.
 * Model: rigged humanoid with idle/walk clips (/public/models/character.glb, Mixamo skeleton).
 * Sitting, typing, presenting, pointing, waving and looking at the visitor are layered on top of the
 * clips procedurally: each pose aims limb bones at target directions in the character's own space,
 * so it works with any Mixamo-rigged replacement model with the same bone names.
 */
export const CHARACTER_URL = "/models/character.glb";
useGLTF.preload(CHARACTER_URL);

export const SEAT_HEIGHT = 0.5; // world units, matches the chair in World.tsx

// scratch objects (no per-frame allocation)
const _wq = new THREE.Quaternion();
const _pq = new THREE.Quaternion();
const _rq = new THREE.Quaternion();
const _tq = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _dir = new THREE.Vector3();

/** Rotate `bone` so that its local `axis` points along world direction `dir`, blended by `w`. */
function aim(bone: THREE.Object3D, axis: THREE.Vector3, dir: THREE.Vector3, w: number) {
  if (w < 0.002 || !bone.parent) return;
  bone.getWorldQuaternion(_wq);
  _v.copy(axis).applyQuaternion(_wq).normalize();
  _rq.setFromUnitVectors(_v, _v2.copy(dir).normalize());
  _tq.copy(_rq).multiply(_wq);
  bone.parent.getWorldQuaternion(_pq).invert();
  _tq.premultiply(_pq);
  bone.quaternion.slerp(_tq, Math.min(1, w));
  bone.updateMatrixWorld(true);
}

type Rig = {
  hips: THREE.Object3D; spine: THREE.Object3D; spine2: THREE.Object3D; neck: THREE.Object3D; head: THREE.Object3D;
  arm: [THREE.Object3D, THREE.Object3D]; fore: [THREE.Object3D, THREE.Object3D]; hand: [THREE.Object3D, THREE.Object3D];
  upLeg: [THREE.Object3D, THREE.Object3D]; leg: [THREE.Object3D, THREE.Object3D];
  // local axes pointing to each bone's child
  ax: Map<THREE.Object3D, THREE.Vector3>;
  headFwd: THREE.Vector3;
  hipY: number; // standing hip height in model units
  side: number; // +1 if the character's right is +X in model space, else -1
};

const W0 = { sit: 0, type: 0, present: 0, point: 0, wave: 0, look: 0 };
type Weights = typeof W0;

export default function Character() {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(CHARACTER_URL);
  const { actions, mixer } = useAnimations(animations, body);
  const rig = useRef<Rig | null>(null);
  const w = useRef<Weights>({ ...W0 });
  const st = useRef({ prevX: Number.NaN, walking: false, dirSign: 1, current: "" as string });

  // Premium black + champagne-gold materials
  useMemo(() => {
    scene.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isMesh) return;
      m.frustumCulled = false;
      const name = (Array.isArray(m.material) ? m.material[0] : m.material)?.name ?? "";
      m.material = /Joint/i.test(name)
        ? new THREE.MeshStandardMaterial({ color: "#D6A85F", metalness: 0.9, roughness: 0.28, envMapIntensity: 1.2 })
        : new THREE.MeshStandardMaterial({ color: "#0c0c0c", metalness: 0.05, roughness: 0.62, envMapIntensity: 0.25 });
    });
  }, [scene]);

  useEffect(() => () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.geometry?.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x?.dispose()); }
    });
  }, [scene]);

  // Build the rig description once, from the bind pose
  useEffect(() => {
    const g = (n: string) => scene.getObjectByName("mixamorig" + n) ?? scene.getObjectByName("mixamorig:" + n);
    const req = ["Hips", "Spine", "Spine2", "Neck", "Head", "LeftArm", "RightArm", "LeftForeArm", "RightForeArm", "LeftHand", "RightHand", "LeftUpLeg", "RightUpLeg", "LeftLeg", "RightLeg", "LeftFoot", "RightFoot", "Spine1"];
    const b = Object.fromEntries(req.map((n) => [n, g(n)]));
    if (req.some((n) => !b[n])) { console.warn("Character: missing Mixamo bones, poses disabled"); return; }
    body.current.updateMatrixWorld(true);
    const ax = new Map<THREE.Object3D, THREE.Vector3>();
    const link = (a: string, c: string) => ax.set(b[a]!, b[c]!.position.clone().normalize());
    link("LeftArm", "LeftForeArm"); link("RightArm", "RightForeArm");
    link("LeftForeArm", "LeftHand"); link("RightForeArm", "RightHand");
    link("LeftUpLeg", "LeftLeg"); link("RightUpLeg", "RightLeg");
    link("LeftLeg", "LeftFoot"); link("RightLeg", "RightFoot");
    link("Spine", "Spine1"); link("Neck", "Head");
    // head forward (model +Z) expressed in head-local space
    const rootQ = body.current.getWorldQuaternion(new THREE.Quaternion());
    const fwdW = new THREE.Vector3(0, 0, 1).applyQuaternion(rootQ);
    const headFwd = fwdW.applyQuaternion(b.Head!.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
    const toLocal = (o: THREE.Object3D) => body.current.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
    const side = Math.sign(toLocal(b.RightArm!).x - toLocal(b.LeftArm!).x) || -1;
    rig.current = {
      hips: b.Hips!, spine: b.Spine!, spine2: b.Spine2!, neck: b.Neck!, head: b.Head!,
      arm: [b.LeftArm!, b.RightArm!], fore: [b.LeftForeArm!, b.RightForeArm!], hand: [b.LeftHand!, b.RightHand!],
      upLeg: [b.LeftUpLeg!, b.RightUpLeg!], leg: [b.LeftLeg!, b.RightLeg!],
      ax, headFwd, hipY: toLocal(b.Hips!).y, side,
    };
  }, [scene]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const reduced = isReduced();
    const p = sceneState.pose;
    const g = root.current;
    const s = st.current;

    // ── root motion from the scroll-driven pose
    const x = p.charX + sceneState.introOffset;
    if (Number.isNaN(s.prevX)) s.prevX = x;
    const dx = x - s.prevX;
    const v = dtRaw > 0 ? Math.abs(dx) / dtRaw : 0;
    s.prevX = x;
    if (Math.abs(dx) > 1e-4) s.dirSign = Math.sign(dx);
    s.walking = s.walking ? v > 0.12 : v > 0.45;
    const walking = s.walking && !reduced;
    g.position.x = x;
    const targetRot = walking ? (s.dirSign > 0 ? Math.PI / 2 : -Math.PI / 2) : p.charRot;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRot, walking ? 10 : 5, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, p.charScale, 5, dt));

    const action: Action = walking ? "walk" : REST_ACTIONS[sceneState.scene] ?? "idle";

    // ── base clip
    const clip = action === "walk" ? "walk" : "idle";
    if (s.current !== clip) {
      const next = actions[clip];
      const prev = actions[s.current];
      if (next) {
        next.reset().setEffectiveWeight(1).fadeIn(0.35).play();
        prev?.fadeOut(0.35);
        s.current = clip;
      }
    }
    const walkAction = actions.walk;
    if (walkAction) walkAction.timeScale = THREE.MathUtils.clamp(v / 1.4, 0.6, 1.6);
    mixer.timeScale = reduced ? 0 : 1;

    // ── pose weights
    const W = w.current;
    const sitting = action === "type" && Math.abs(g.rotation.y - p.charRot) < 0.6;
    const target: Weights = {
      sit: sitting ? 1 : 0,
      type: sitting ? 1 : 0,
      present: action === "present" ? 1 : 0,
      point: action === "point" ? 1 : 0,
      wave: action === "wave" ? 1 : 0,
      look: action === "walk" || action === "type" ? 0 : 1,
    };
    (Object.keys(W) as (keyof Weights)[]).forEach((k) => {
      W[k] = reduced ? target[k] : THREE.MathUtils.damp(W[k], target[k], k === "sit" ? 4.5 : 6, dt);
    });

    // seated: lower the body so the hips rest on the chair
    const R = rig.current;
    if (body.current && R) body.current.position.y = -W.sit * (R.hipY - (SEAT_HEIGHT + 0.08) / Math.max(g.scale.x, 0.01));
  });

  // Procedural pose layer: runs after the mixer has written the clip pose for this frame.
  useFrame(({ clock, camera }) => {
    const R = rig.current;
    if (!R) return;
    const W = w.current;
    const t = clock.elapsedTime;
    const amp = isReduced() ? 0 : 1;
    const g = root.current;
    g.updateMatrixWorld(true);
    const q = g.getWorldQuaternion(new THREE.Quaternion());
    const F = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    const U = new THREE.Vector3(0, 1, 0);
    const Rt = new THREE.Vector3(R.side, 0, 0).applyQuaternion(q); // character's right
    const d = (f: number, u: number, r: number) => _dir.set(0, 0, 0).addScaledVector(F, f).addScaledVector(U, u).addScaledVector(Rt, r);
    const AX = (b: THREE.Object3D) => R.ax.get(b)!;

    // Sit: thighs forward, shins down, slight forward lean
    if (W.sit > 0.002) {
      aim(R.spine, AX(R.spine), d(0.22, 1, 0), W.sit);
      [0, 1].forEach((i) => {
        const sgn = i === 1 ? 1 : -1;
        aim(R.upLeg[i], AX(R.upLeg[i]), d(1, -0.12, sgn * 0.12), W.sit);
        aim(R.leg[i], AX(R.leg[i]), d(0.22, -1, sgn * 0.04), W.sit);
      });
    }
    // Type: forearms forward onto the keyboard, small finger-like jitter
    if (W.type > 0.002) {
      [0, 1].forEach((i) => {
        const sgn = i === 1 ? 1 : -1;
        aim(R.arm[i], AX(R.arm[i]), d(0.5, -1, sgn * 0.18), W.type);
        aim(R.fore[i], AX(R.fore[i]), d(1, 0.05 + Math.sin(t * 13 + i * 2.1) * 0.06 * amp, -sgn * 0.32), W.type);
      });
      aim(R.head, R.headFwd, d(1, -0.42, 0), W.type * 0.8);
    }
    // Present: open right arm toward the board on the character's right
    if (W.present > 0.002) {
      const sway = Math.sin(t * 1.3) * 0.05 * amp;
      aim(R.arm[1], AX(R.arm[1]), d(0.45, -0.55 + sway, 0.75), W.present);
      aim(R.fore[1], AX(R.fore[1]), d(0.75, 0.05 + sway, 0.65), W.present);
    }
    // Point: right arm at a world-space target (active skill tile or the project display)
    if (W.point > 0.002) {
      const tg = sceneState.scene === 2
        ? sceneState.targets.skills[sceneState.activeSkill >= 0 ? sceneState.activeSkill : sceneState.autoSkill] ?? sceneState.targets.display
        : sceneState.targets.display;
      const sh = R.arm[1].getWorldPosition(new THREE.Vector3());
      const to = new THREE.Vector3(tg[0], tg[1], tg[2]).sub(sh).normalize();
      // keep it on the character's right-front hemisphere
      if (to.dot(F) < -0.2) to.addScaledVector(F, 0.6).normalize();
      aim(R.arm[1], AX(R.arm[1]), to, W.point);
      aim(R.fore[1], AX(R.fore[1]), to, W.point);
      aim(R.head, R.headFwd, to.clone().lerp(_v.copy(camera.position).sub(R.head.getWorldPosition(new THREE.Vector3())).normalize(), 0.35), W.point * 0.7);
    }
    // Wave: right arm up and out, forearm swings
    if (W.wave > 0.002) {
      aim(R.arm[1], AX(R.arm[1]), d(0.25, 0.55, 0.85), W.wave);
      aim(R.fore[1], AX(R.fore[1]), d(0.15, 1, Math.sin(t * 7) * 0.45 * amp), W.wave);
    }
    // Look at the visitor (camera), softly following the cursor
    if (W.look > 0.002 && W.point < 0.5) {
      const hp = R.head.getWorldPosition(new THREE.Vector3());
      const to = _v.copy(camera.position).sub(hp);
      to.x += sceneState.mouse.x * 1.2 * amp; to.y += sceneState.mouse.y * 0.6 * amp;
      to.normalize();
      // clamp: don't turn the head more than ~70° from the body's forward
      if (to.dot(F) < 0.35) to.lerp(F, 0.5).normalize();
      aim(R.neck, AX(R.neck), d(0, 1, 0).lerp(to, 0.15).normalize(), W.look * 0.5);
      aim(R.head, R.headFwd, to, W.look * 0.75);
    }
  });

  return (
    <group ref={root}>
      <group ref={body}><primitive object={scene} /></group>
    </group>
  );
}
