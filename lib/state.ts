import { useSyncExternalStore } from "react";

export type Pose = { camX: number; camY: number; camZ: number; charX: number; charScale: number; charRot: number };
/** What the character is doing. Walking is decided from movement; the others are per-scene rest actions. */
export type Action = "idle" | "walk" | "type" | "present" | "point" | "wave";

export const SCENE_IDS = ["intro", "about", "skills", "projects", "experience", "contact"] as const;
export const REST_ACTIONS: Action[] = ["type", "present", "point", "point", "idle", "wave"];

// World x of each scene's camera centre. Everything lives on one long studio floor.
export const SCENE_X = [0, 10, 20, 30, 41.5, 67];
export const WALK_LENGTH = 16; // distance walked during the (pinned) Experience scene
export const PILLARS = [43, 47.5, 52, 56.5]; // one monolith per milestone

// Character offset from the camera centre (desktop) and the direction it faces at rest.
const DX = [2.05, -1.45, -2.55, 2.75, -1.6, 2.0];
const ROT = [-0.75, 0.2, 0.85, -0.55, Math.PI / 2, -0.15];

export function buildPoses(mobile: boolean): Pose[] {
  return SCENE_X.map((x, i) => ({
    camX: x + (mobile ? DX[i] * 0.85 : 0),
    camY: mobile ? (i === 0 ? -2.15 : -1.55) : 0,
    camZ: mobile ? (i === 0 ? 8.6 : 7.4) : 6.6,
    charX: x + DX[i],
    charScale: 1,
    charRot: ROT[i],
  }));
}

export const sceneState = {
  pose: { ...buildPoses(false)[0] } as Pose,
  /** Extra x offset used by the walk-in intro; decays to 0. */
  introOffset: 0,
  scene: 0,
  expIndex: 0,
  activeSkill: -1,
  autoSkill: 0,
  activeProject: 0,
  mobile: false,
  ready: false,
  mouse: { x: 0, y: 0 },
  /** World-space points the character can point at, written by World. */
  targets: { skills: [] as [number, number, number][], display: [0, 0, 0] as [number, number, number] },
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

if (typeof window !== "undefined") (window as unknown as { __scene?: typeof sceneState }).__scene = sceneState;

export const setScene = (i: number) => { if (sceneState.scene !== i) { sceneState.scene = i; emit(); } };
export const setExpIndex = (i: number) => { if (sceneState.expIndex !== i) { sceneState.expIndex = i; emit(); } };
export const setReady = () => { if (!sceneState.ready) { sceneState.ready = true; emit(); } };
export const setActiveSkill = (i: number) => { if (sceneState.activeSkill !== i) { sceneState.activeSkill = i; emit(); } };
export const setActiveProject = (i: number) => { if (sceneState.activeProject !== i) { sceneState.activeProject = i; emit(); } };

export const useScene = () => useSyncExternalStore(subscribe, () => sceneState.scene, () => 0);
export const useExpIndex = () => useSyncExternalStore(subscribe, () => sceneState.expIndex, () => 0);
export const useSceneReady = () => useSyncExternalStore(subscribe, () => sceneState.ready, () => false);
export const useActiveSkill = () => useSyncExternalStore(subscribe, () => sceneState.activeSkill, () => -1);
export const useActiveProject = () => useSyncExternalStore(subscribe, () => sceneState.activeProject, () => 0);
