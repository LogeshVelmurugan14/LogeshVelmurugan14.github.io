"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getLenis } from "@/lib/lenis";
import { isReduced } from "@/lib/motion";

/** Gold curtain that sweeps across when you jump to a section from the menu. Trigger: wipeTo(id). */
export const wipeTo = (id: string) => window.dispatchEvent(new CustomEvent("lv:wipe", { detail: id }));

export default function PageWipe() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (!target) return;
      const top = id === "home" ? 0 : target.getBoundingClientRect().top + window.scrollY - 71;
      const jump = () => { const l = getLenis(); if (l) l.scrollTo(top, { immediate: true, force: true }); else window.scrollTo(0, top); };
      if (isReduced() || !el.current) { jump(); return; }
      gsap.timeline()
        .set(el.current, { autoAlpha: 1, yPercent: 100 })
        .to(el.current, { yPercent: 0, duration: 0.45, ease: "expo.in" })
        .add(jump)
        .to(el.current, { yPercent: -100, duration: 0.6, ease: "expo.out", delay: 0.05 })
        .set(el.current, { autoAlpha: 0 });
    };
    window.addEventListener("lv:wipe", on);
    return () => window.removeEventListener("lv:wipe", on);
  }, []);
  return (
    <div ref={el} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[200] grid place-items-center bg-[linear-gradient(180deg,rgb(var(--a5)),rgb(var(--a4))_50%,rgb(var(--a)))]">
      <span className="text-[clamp(3rem,10vw,7rem)] font-extrabold tracking-[-0.06em] text-[rgb(var(--on-accent))]">LV<sup className="text-[0.4em]">®</sup></span>
    </div>
  );
}
