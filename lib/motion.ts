import { useSyncExternalStore } from "react";

// Reduced-motion store: OS preference OR the user's own toggle (remembered in localStorage).
const KEY = "lv-reduce-motion";
let reduced = false;
let initialised = false;
const listeners = new Set<() => void>();

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  let stored: string | null = null;
  try { stored = window.localStorage.getItem(KEY); } catch { /* storage may be blocked */ }
  const os = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  reduced = stored === null ? os : stored === "1";
}

export function isReduced() { init(); return reduced; }

export function setReducedMotion(v: boolean) {
  init();
  reduced = v;
  try { window.localStorage.setItem(KEY, v ? "1" : "0"); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; }

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => isReduced(), () => false);
}
