"use client";
import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Fades/slides up every [data-reveal] child once the container scrolls into view. No-op when motion is reduced. */
export function useReveal(ref: RefObject<HTMLElement | null>, enabled = true) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !enabled || !ref.current) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current);
      if (!items.length) return;
      gsap.from(items, {
        y: 32, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced, enabled, ref]);
}
