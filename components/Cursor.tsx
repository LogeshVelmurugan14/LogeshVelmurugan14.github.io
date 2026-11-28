"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { isReduced } from "@/lib/motion";

/**
 * Gold cursor follower: a small dot that tracks the pointer exactly and a ring that trails it.
 * The ring grows over links, buttons and cards. The native cursor stays visible (usability).
 * Fine pointers only; off for touch and reduced motion.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReduced() || !window.matchMedia("(pointer: fine)").matches) return;
    const d = dot.current!, r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (!shown) { gsap.to([d, r], { autoAlpha: 1, duration: 0.3 }); shown = true; }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const hot = (e.target as HTMLElement).closest("a, button, [role=switch], .card, input, textarea");
      gsap.to(r, { scale: hot ? 1.9 : 1, duration: 0.35, ease: "power3.out" });
      r.style.backgroundColor = hot ? "rgb(var(--a) / .12)" : "transparent";
      gsap.to(d, { scale: hot ? 0.4 : 1, duration: 0.25 });
    };
    const leave = () => { gsap.to([d, r], { autoAlpha: 0, duration: 0.3 }); shown = false; };
    const down = () => gsap.to(r, { scale: "-=0.25", duration: 0.15, yoyo: true, repeat: 1 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[250] hidden h-9 w-9 rounded-full border border-[rgb(var(--a)/.70)] transition-colors duration-300 [@media(pointer:fine)]:block" />
      <div ref={dot} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[251] hidden h-1.5 w-1.5 rounded-full bg-[rgb(var(--a2))] [@media(pointer:fine)]:block" />
    </>
  );
}
