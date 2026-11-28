"use client";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";
const KEY = "lv-theme";

/**
 * Pill switch: a gold knob slides across the track. Dark mode = knob left, moon and stars on the right;
 * light mode = knob right, sun on the left. The initial theme is set before paint in app/layout.tsx.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => { setTheme((document.documentElement.dataset.theme as Theme) || "dark"); }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
      setTheme(next);
    };

    // circular reveal that grows out of the switch (View Transitions API)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduced) { apply(); return; }
    if (!doc.startViewTransition) {
      // fallback: a short colour cross-fade on every element
      root.classList.add("theme-fade");
      apply();
      window.setTimeout(() => root.classList.remove("theme-fade"), 650);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-vt");
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      const anim = root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
      );
      anim.finished.finally(() => root.classList.remove("theme-vt"));
    }).catch(() => root.classList.remove("theme-vt"));
  };

  const light = theme === "light";
  return (
    <button type="button" role="switch" aria-checked={light} aria-label="Light mode" onClick={toggle} title={light ? "Switch to dark mode" : "Switch to light mode"}
      className={`relative h-[30px] w-[58px] shrink-0 rounded-full border transition-colors duration-500 ${light ? "border-[rgba(160,112,40,.35)] bg-[#EADFCB]" : "border-white/10 bg-[#1b1b1b]"} shadow-[inset_0_1px_3px_rgba(0,0,0,.45)] ${className}`}>
      {/* moon + stars (visible in dark mode, right side) */}
      <span aria-hidden className={`absolute right-[7px] top-1/2 -translate-y-1/2 transition-all duration-500 ${light ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="#F5F0E8"><path d="M19.5 14.6A7.5 7.5 0 0 1 9.4 4.5a7.5 7.5 0 1 0 10.1 10.1z" /></svg>
        <span className="absolute -left-[3px] -top-[2px] h-[2px] w-[2px] rounded-full bg-white" />
        <span className="absolute -left-[1px] top-[8px] h-[1.5px] w-[1.5px] rounded-full bg-white/80" />
      </span>
      {/* sun (visible in light mode, left side) */}
      <span aria-hidden className={`absolute left-[7px] top-1/2 -translate-y-1/2 transition-all duration-500 ${light ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="rgb(var(--a5))" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" fill="rgb(var(--a5))" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
        </svg>
      </span>
      {/* knob */}
      <span aria-hidden className={`absolute top-1/2 h-[24px] w-[24px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(var(--a3)),rgb(var(--a))_55%,rgb(var(--a5)))] shadow-[0_2px_6px_rgba(0,0,0,.45)] transition-[left] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${light ? "left-[30px]" : "left-[2px]"}`} />
    </button>
  );
}
