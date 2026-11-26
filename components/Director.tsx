"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENE_IDS, WALK_LENGTH, buildPoses, sceneState, setExpIndex, setScene } from "@/lib/state";
import { useReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Wires the six page sections to the 3D character pose via GSAP ScrollTrigger. Renders only the top progress bar. */
export default function Director() {
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    sceneState.mobile = mobile;
    const poses = buildPoses(mobile);
    Object.assign(sceneState.pose, poses[0]);
    const scrub: number | boolean = reduced ? true : 1.2;
    const id = (i: number) => `#${SCENE_IDS[i]}`;

    const ctx = gsap.context(() => {
      SCENE_IDS.forEach((_, i) =>
        ScrollTrigger.create({
          trigger: id(i), start: "top 55%", end: "bottom 55%",
          onToggle: (self) => { if (self.isActive) setScene(i); },
        })
      );

      const move = (from: typeof poses[number], to: typeof poses[number], trigger: string, start: string, end: string, extra?: ScrollTrigger.Vars) =>
        gsap.fromTo(sceneState.pose, { ...from }, {
          ...to, ease: "none", immediateRender: false,
          scrollTrigger: { trigger, start, end, scrub, ...extra },
        });

      // scene i-1 -> scene i, played while section i scrolls into place
      for (let i = 1; i <= 4; i++) move(poses[i - 1], poses[i], id(i), "top bottom", "top top");

      // Experience: character walks along the path while the section is pinned-by-sticky
      const walkEnd = { ...poses[4], charX: poses[4].charX + WALK_LENGTH, camX: poses[4].camX + WALK_LENGTH };
      move(poses[4], walkEnd, id(4), "top top", "bottom bottom", {
        onUpdate: (self) => setExpIndex(Math.min(3, Math.floor(self.progress * 4))),
      });

      move(walkEnd, poses[5], id(5), "top bottom", "top top");

      if (bar.current) {
        gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 400);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [mobile, reduced]);

  return <div ref={bar} className="fixed top-0 left-0 z-[60] h-[2px] w-full origin-left scale-x-0 bg-gold" aria-hidden />;
}
