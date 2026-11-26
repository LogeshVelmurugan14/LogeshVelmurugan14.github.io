"use client";
import { useRef } from "react";
import Image from "next/image";
import { moreClients, projects, showcase } from "@/data/projects";
import { setActiveProject, useActiveProject } from "@/lib/state";
import ProjectRow from "../ProjectRow";
import { useReveal } from "../useReveal";

export default function Projects() {
  const stage = useRef<HTMLDivElement>(null);
  const active = useActiveProject();
  useReveal(stage);
  const focus = (slug: string) => {
    const i = showcase.findIndex((p) => p.slug === slug);
    if (i >= 0) setActiveProject(i);
  };

  return (
    <section id="projects" className="relative">
      {/* Stage: the character presents the work on the big display */}
      <div ref={stage} className="section !items-end md:!items-center">
        <div className="shell">
          <div className="md:w-[44%] lg:w-[38%]">
            <p data-reveal className="chapter label mb-6">03 — Selected work</p>
            <h2 data-reveal className="h2">Real sites.<br /><span className="text-gold">Live clients.</span></h2>
            <p data-reveal className="lede mt-6">Websites I built and took live for businesses and organisations. Choose one to put it on the big screen.</p>
            <ul data-reveal className="mt-8 border-t border-ivory/10">
              {showcase.map((p, i) => (
                <li key={p.slug}>
                  <button onMouseEnter={() => setActiveProject(i)} onFocus={() => setActiveProject(i)} onClick={() => setActiveProject(i)}
                    aria-pressed={active === i}
                    className="group flex w-full items-center justify-between border-b border-ivory/10 py-4 text-left">
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.7rem] text-gold">0{i + 1}</span>
                      <span className={`text-xl md:text-2xl font-extrabold uppercase tracking-[-0.03em] transition-colors ${active === i ? "text-softgold" : "text-ivory/80 group-hover:text-ivory"}`}>{p.title}</span>
                    </span>
                    <span className={`label-muted transition-opacity ${active === i ? "opacity-100" : "opacity-0"}`}>On screen</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Gallery: full case entries over a solid ground */}
      <div className="relative bg-ink">
        <div className="absolute inset-x-0 -top-40 h-40 bg-gradient-to-b from-transparent to-ink pointer-events-none" aria-hidden />
        <div className="shell pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 pt-6 pb-4">
            <p className="label">Case studies</p>
            <p className="label-muted">{projects.length} projects</p>
          </div>
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} flip={i % 2 === 1} onFocus={() => focus(p.slug)} />
          ))}

          <div className="border-t border-ivory/10 pt-14 md:pt-20">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="label mb-4">More client work</p>
                <p className="lede">More businesses whose websites I built or contributed to.</p>
              </div>
              <ul className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-px overflow-hidden rounded-[6px] border border-ivory/10 bg-ivory/10">
                {moreClients.map((c) => (
                  <li key={c.name} className="group relative grid aspect-[5/3] place-items-center bg-[#EFE9DF] p-6">
                    <Image src={c.logo} alt={c.name} width={250} height={120} className="h-auto max-h-full w-auto max-w-[78%] object-contain mix-blend-multiply grayscale transition duration-500 group-hover:grayscale-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
