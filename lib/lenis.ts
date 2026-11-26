import type Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;

const HEADER = 72;

/** Smooth-scroll to a section id, leaving room for the fixed header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === "top" ? 0 : -HEADER + 1;
  if (instance) instance.scrollTo(el, { offset, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}
