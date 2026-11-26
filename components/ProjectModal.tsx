"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/data/projects";
import DeviceMockup from "./DeviceMockup";
import { getLenis } from "@/lib/lenis";

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getLenis()?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab" || !dialog.current) return;
      const f = dialog.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      getLenis()?.start();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm" onClick={onClose}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}
        className="panel max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8 !bg-graphite">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label">{project.category}</p>
            <h3 id="pm-title" className="mt-1 text-2xl md:text-3xl font-extrabold">{project.title}</h3>
          </div>
          <button ref={closeBtn} onClick={onClose} className="btn btn-ghost !py-2 !px-4" aria-label="Close project details">Close</button>
        </div>
        <div className="my-6"><DeviceMockup device={project.device} label={project.title} /></div>
        {project.placeholder && (
          <p className="label !text-stone border border-stone/30 rounded-lg px-3 py-2 mb-4 !normal-case !tracking-normal !text-xs">
            Placeholder project — edit <code>data/projects.ts</code> to add the real details.
          </p>
        )}
        <p className="text-stone leading-relaxed">{project.description}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div><dt className="label mb-1">Role</dt><dd>{project.role}</dd></div>
          <div><dt className="label mb-1">Stack</dt><dd className="flex flex-wrap gap-2">{project.stack.map((s) => <span key={s} className="rounded-full border border-stone/30 px-2.5 py-0.5 text-sm">{s}</span>)}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl ? <a className="btn btn-gold" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site</a> : <span className="label !text-stone self-center">No live link yet</span>}
          {project.repoUrl && <a className="btn btn-ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source code</a>}
        </div>
      </div>
    </div>
  , document.body);
}
