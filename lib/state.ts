import { useSyncExternalStore } from "react";

export type Pose = { camX: number; camY: number; camZ: number; charX: number; charScale: number; charRot: number };
export type Action = "idle" | "walk" | "type" | "point" | "wave";

export const SCENE_IDS = ["intro", "about", "skills", "projects", "experience", "contact"] as const;
// What the character does when standing still in each scene.
export const REST_ACTIONS: Action[] = ["idle", "type", "point", "point", "idle", "wave"];

// World x-position of each scene and the character's offset from the camera centre.
export const SCENE_X = [0, 10, 20, 30, 41.5, 67];
export const WALK_LENGTH = 16; // how far the character walks during the Experience scene
export const PILLARS = [42, 46, 50, 54]; // one per milestone

export function buildPoses(mobile: boolean): Pose[] {
  const dx = mobile ? [0, 0, 0, 0, 0, 0] : [1.9, -2.3, -2.4, 2.7, -1.5, 1.9];
  const rot = [-0.5, Math.PI / 2, 0.9, -0.9, Math.PI / 2, 0];
  return SCENE_X.map((x, i) => ({
    camX: x + (mobile ? 0.4 : 0),
    camY: mobile ? -2.6 : 0,
    camZ: mobile ? 7.5 : 6.5,
    charX: x + dx[i] + (mobile ? 0.4 : 0) * 0,
    charScale: mobile ? 0.65 : 1.1,
    charRot: rot[i],
  }));
}

export const sceneState = {
  pose: { ...buildPoses(false)[0] } as Pose,
  scene: 0,
  expIndex: 0,
  activeSkill: -1,
  mobile: false,
  ready: false,
  mouse: { x: 0, y: 0 },
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const setScene = (i: number) => { if (sceneState.scene !== i) { sceneState.scene = i; emit(); } };
export const setExpIndex = (i: number) => { if (sceneState.expIndex !== i) { sceneState.expIndex = i; emit(); } };
export const setReady = () => { if (!sceneState.ready) { sceneState.ready = true; emit(); } };
export const setActiveSkill = (i: number) => { sceneState.activeSkill = i; }; // read each frame, no re-render needed

export const useScene = () => useSyncExternalStore(subscribe, () => sceneState.scene, () => 0);
export const useExpIndex = () => useSyncExternalStore(subscribe, () => sceneState.expIndex, () => 0);
export const useSceneReady = () => useSyncExternalStore(subscribe, () => sceneState.ready, () => false);
