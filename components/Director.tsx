"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENE_IDS, WALK_LENGTH, buildPoses, sceneState, setExpIndex, setScene, type Pose } from "@/lib/state";
import { useReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type Segment = { from: Pose; to: Pose; trigger: string; start: string; end: string; ease: (t: number) => number };
const KEYS = ["camX", "camY", "camZ", "charX", "charScale", "charRot"] as const;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const linear = (t: number) => t;

/**
 * Scroll → character/camera pose.
 * Each section transition is a segment whose scroll progress is tracked by ScrollTrigger. Every frame the
 * target pose is computed from the segments in order (later segments win, so it is deterministic however
 * fast you scroll), then the live pose eases toward it. Renders only the top progress bar.
 */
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
    const id = (i: number) => `#${SCENE_IDS[i]}`;
    const walkEnd: Pose = { ...poses[4], charX: poses[4].charX + WALK_LENGTH, camX: poses[4].camX + WALK_LENGTH };

    const segs: Segment[] = [];
    for (let i = 1; i <= 4; i++) segs.push({ from: poses[i - 1], to: poses[i], trigger: id(i), start: "top bottom", end: "top 20%", ease: easeInOut });
    const walkIdx = segs.push({ from: poses[4], to: walkEnd, trigger: id(4), start: "top top", end: "bottom bottom", ease: linear }) - 1;
    segs.push({ from: walkEnd, to: poses[5], trigger: id(5), start: "top bottom", end: "top 20%", ease: easeInOut });
    const prog = segs.map(() => 0);
    const target: Pose = { ...poses[0] };

    const ctx = gsap.context(() => {
      SCENE_IDS.forEach((_, i) =>
        ScrollTrigger.create({
          trigger: id(i), start: "top 55%", end: "bottom 55%",
          onToggle: (self) => { if (self.isActive) setScene(i); },
        })
      );
      segs.forEach((s, i) => ScrollTrigger.create({
        trigger: s.trigger, start: s.start, end: s.end,
        onUpdate: (self) => {
          prog[i] = self.progress;
          if (i === walkIdx) setExpIndex(Math.min(3, Math.floor(self.progress * 4.2)));
        },
        onRefresh: (self) => { prog[i] = self.progress; },
      }));
      if (bar.current) gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
    });

    const tick = (_time: number, deltaMs: number) => {
      Object.assign(target, poses[0]);
      segs.forEach((s, i) => {
        if (prog[i] <= 0) return;
        const e = s.ease(prog[i]);
        KEYS.forEach((k) => { target[k] = s.from[k] + (s.to[k] - s.from[k]) * e; });
      });
      const dt = Math.min(deltaMs / 1000, 0.1);
      const p = sceneState.pose;
      KEYS.forEach((k) => {
        p[k] = reduced ? target[k] : p[k] + (target[k] - p[k]) * (1 - Math.exp(-3.2 * dt));
      });
    };
    gsap.ticker.add(tick);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [mobile, reduced]);

  return <div ref={bar} className="fixed top-0 left-0 z-[60] h-px w-full origin-left scale-x-0 bg-gold" aria-hidden />;
}
