"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useReveal } from "../useReveal";
import { useReducedMotion } from "@/lib/motion";

function MagneticButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [n, setN] = useState(0);
  const reduced = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - (r.left + r.width / 2)) * 0.35, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.3 });
  };
  const leave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
  return (
    <div className="flex h-full min-h-[10rem] items-center justify-center" onPointerMove={move} onPointerLeave={leave}>
      <button ref={ref} className="btn btn-gold" onClick={() => setN(n + 1)}>Clicked {n}×</button>
    </div>
  );
}

function SpotlightCard() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={move}
      className="flex h-full min-h-[10rem] items-center justify-center rounded-xl border border-gold/20 text-stone text-sm"
      style={{ background: "radial-gradient(160px circle at var(--x,50%) var(--y,50%), rgba(232,201,141,0.28), #111 70%)" }}>
      Move your cursor here
    </div>
  );
}

function DragCube() {
  const [rot, setRot] = useState({ x: -20, y: 30 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const faces = ["translateZ(50px)", "rotateY(90deg) translateZ(50px)", "rotateY(180deg) translateZ(50px)", "rotateY(-90deg) translateZ(50px)", "rotateX(90deg) translateZ(50px)", "rotateX(-90deg) translateZ(50px)"];
  const key = (e: React.KeyboardEvent) => {
    const s = 15;
    if (e.key === "ArrowLeft") setRot((r) => ({ ...r, y: r.y - s }));
    if (e.key === "ArrowRight") setRot((r) => ({ ...r, y: r.y + s }));
    if (e.key === "ArrowUp") setRot((r) => ({ ...r, x: r.x + s }));
    if (e.key === "ArrowDown") setRot((r) => ({ ...r, x: r.x - s }));
  };
  return (
    <div tabIndex={0} role="img" aria-label="Draggable 3D cube. Drag, or use arrow keys to rotate." onKeyDown={key}
      className="flex h-full min-h-[10rem] items-center justify-center touch-none cursor-grab active:cursor-grabbing select-none"
      style={{ perspective: 500 }}
      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
        drag.current = { x: e.clientX, y: e.clientY };
        setRot((r) => ({ x: r.x - dy * 0.6, y: r.y + dx * 0.6 }));
      }}
      onPointerUp={() => { drag.current = null; }}>
      <div className="relative h-[100px] w-[100px]" style={{ transformStyle: "preserve-3d", transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
        {faces.map((t, i) => (
          <div key={i} className="absolute inset-0 border border-gold/70 bg-graphite/70 flex items-center justify-center text-gold font-bold" style={{ transform: t }}>{i + 1}</div>
        ))}
      </div>
    </div>
  );
}

export default function Playground() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const tiles = [
    { title: "Magnetic button", note: "GSAP pulls the button toward your cursor.", el: <MagneticButton /> },
    { title: "Cursor spotlight", note: "A radial gradient tracks the pointer.", el: <SpotlightCard /> },
    { title: "Drag the cube", note: "Pure CSS 3D. Drag or use arrow keys.", el: <DragCube /> },
  ];
  return (
    <section id="playground" ref={ref} className="section">
      <div className="mx-auto w-full max-w-7xl">
        <p data-reveal className="label mb-4">Extra — Playground</p>
        <h2 data-reveal className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">SMALL <span className="text-gold">EXPERIMENTS.</span></h2>
        <div className="grid gap-4 md:grid-cols-3">
          {tiles.map((t) => (
            <div key={t.title} data-reveal className="panel p-5 flex flex-col">
              <div className="flex-1">{t.el}</div>
              <h3 className="mt-4 font-bold">{t.title}</h3>
              <p className="text-sm text-stone">{t.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
