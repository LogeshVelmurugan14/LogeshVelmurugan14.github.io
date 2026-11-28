"use client";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/motion";

/** Flowing gold light streaks (the curved lines in the design). Drawn in when they enter the view. */
export function GoldStreaks({ className = "", variant = 0 }: { className?: string; variant?: 0 | 1 | 2 }) {
  const paths = [
    ["M-20 420 C 220 380, 420 300, 620 170 S 980 -40, 1240 20", "M-20 470 C 260 430, 480 350, 700 220 S 1020 20, 1240 70"],
    ["M1240 80 C 1000 160, 860 320, 640 380 S 200 420, -20 520", "M1240 150 C 1020 230, 880 360, 660 430 S 240 470, -20 570"],
    ["M-20 300 C 300 330, 560 260, 820 140 S 1100 40, 1240 60"],
  ][variant];
  return (
    <svg aria-hidden data-anim="draw" className={`pointer-events-none absolute ${className}`} viewBox="0 0 1220 560" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id={`streak-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "rgb(var(--a))" }} stopOpacity="0" />
          <stop offset=".5" style={{ stopColor: "rgb(var(--a2))" }} stopOpacity=".95" />
          <stop offset="1" style={{ stopColor: "rgb(var(--a))" }} stopOpacity="0" />
        </linearGradient>
        <filter id={`glow-${variant}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {paths.map((d, i) => (
        <path key={i} d={d} stroke={`url(#streak-${variant})`} strokeWidth={i === 0 ? 1.8 : 1} opacity={i === 0 ? 1 : 0.55} filter={`url(#glow-${variant})`} />
      ))}
    </svg>
  );
}

/** Gold elliptical orbit rings drawn around an object image. */
export function Orbit({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden data-anim="draw" className={`pointer-events-none absolute ${className}`} viewBox="0 0 400 200" fill="none">
      <defs>
        <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style={{ stopColor: "rgb(var(--a2))" }} stopOpacity=".1" /><stop offset=".5" style={{ stopColor: "rgb(var(--a2))" }} /><stop offset="1" style={{ stopColor: "rgb(var(--a))" }} stopOpacity=".2" /></linearGradient>
        <filter id="oglow"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <path d="M200 30 C 320 30, 390 70, 390 100 C 390 140, 300 175, 200 175 C 90 175, 10 140, 10 100 C 10 60, 90 30, 200 30 Z" stroke="url(#orbit)" strokeWidth="2.2" filter="url(#oglow)" />
      <path d="M200 50 C 300 50, 360 80, 360 104 C 360 135, 290 160, 200 160 C 110 160, 40 135, 40 104 C 40 78, 110 50, 200 50 Z" stroke="url(#orbit)" strokeWidth="1.2" opacity=".6" />
    </svg>
  );
}

/** Pointer-driven 3D tilt on hover (transform only, off for touch and reduced motion). */
export function Tilt({ children, className = "", max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`transition-transform duration-500 ease-out will-change-transform ${className}`}>{children}</div>;
}
