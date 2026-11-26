"use client";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import DeviceMockup from "./DeviceMockup";
import { useReducedMotion } from "@/lib/motion";

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project, el: HTMLElement) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <button ref={ref} onPointerMove={move} onPointerLeave={leave} onClick={() => ref.current && onOpen(project, ref.current)}
      className="panel group relative text-left p-4 transition-[transform,border-color] duration-200 hover:border-gold/60 will-change-transform"
      style={{ backgroundImage: "radial-gradient(240px circle at var(--mx,50%) var(--my,0%), rgba(232,201,141,0.10), transparent 70%)" }}>
      <div className="mb-4"><DeviceMockup device={project.device} label={project.title} /></div>
      <div className="flex items-center justify-between gap-2">
        <span className="label !text-[0.65rem]">{project.category}</span>
        {project.placeholder && <span className="label !text-[0.6rem] !text-stone border border-stone/30 rounded px-1.5 py-0.5">Placeholder</span>}
      </div>
      <h3 className="mt-2 font-bold text-lg group-hover:text-softgold transition-colors">{project.title}</h3>
      <p className="mt-1 text-sm text-stone line-clamp-2">{project.summary}</p>
    </button>
  );
}
