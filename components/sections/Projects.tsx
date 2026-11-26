"use client";
import { useCallback, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import ProjectCard from "../ProjectCard";
import ProjectModal from "../ProjectModal";
import { useReveal } from "../useReveal";

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<Project | null>(null);
  useReveal(ref);

  const open = (p: Project, el: HTMLElement) => { opener.current = el; setActive(p); };
  const close = useCallback(() => { setActive(null); opener.current?.focus(); }, []);

  return (
    <section id="projects" ref={ref} className="section">
      <div className="mx-auto w-full max-w-7xl">
        <div className="lg:w-[70%]">
          <p data-reveal className="label mb-4">03 — Projects</p>
          <h2 data-reveal className="text-4xl md:text-6xl font-extrabold tracking-tight">SELECTED <span className="text-gold">WORK.</span></h2>
          <p data-reveal className="mt-3 mb-8 text-sm text-stone max-w-lg">These cards are placeholders. Replace them in <code className="text-softgold">data/projects.ts</code> with real projects.</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((p) => <div key={p.slug} data-reveal><ProjectCard project={p} onOpen={open} /></div>)}
          </div>
        </div>
      </div>
      {active && <ProjectModal project={active} onClose={close} />}
    </section>
  );
}
