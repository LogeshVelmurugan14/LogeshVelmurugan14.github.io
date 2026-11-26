"use client";
import { useRef } from "react";
import Image from "next/image";
import { moreClients, moreWork, projects, research } from "@/data/projects";
import ProjectFeature from "../ProjectFeature";
import { useReveal } from "../useReveal";

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="work" ref={ref} aria-labelledby="work-title" className="section !pt-16 md:!pt-24">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end pb-10 md:pb-14" data-reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-accent mb-5">01 — Selected work</p>
            <h2 id="work-title" className="h-section">Live websites,<br />real clients.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="body-lg">Websites I developed and took live. Hover a preview to scroll through the real homepage, or open the live site.</p>
            <p className="mt-4 font-mono text-xs text-muted">{String(projects.length).padStart(2, "0")} featured · {moreWork.length} more below</p>
          </div>
        </div>

        {projects.map((p, i) => <ProjectFeature key={p.slug} p={p} n={i + 1} />)}

        {/* More work */}
        <div className="border-t border-line pt-16 md:pt-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal>
              <p className="eyebrow mb-4">More recent work</p>
              <h3 className="h-sub">At Weone Digital, 2025–26</h3>
              <p className="body mt-4">Client and in-house projects from my latest annual report. These are agency projects, so I don&apos;t show screenshots of them here.</p>
            </div>
            <div className="lg:col-span-8" data-reveal>
              <table className="w-full text-left">
                <caption className="sr-only">Recent projects at Weone Digital</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="eyebrow pb-3 font-normal">Project</th>
                    <th scope="col" className="eyebrow pb-3 font-normal hidden md:table-cell">Stack</th>
                    <th scope="col" className="eyebrow pb-3 font-normal text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {moreWork.map((w) => (
                    <tr key={w.name} className="border-b border-line align-top">
                      <th scope="row" className="py-5 pr-4 font-normal">
                        <span className="block text-lg font-bold tracking-tight">{w.name}</span>
                        <span className="block text-sm text-muted">{w.type}<span className="md:hidden"> · {w.stack}</span></span>
                      </th>
                      <td className="py-5 pr-4 text-sm text-paper/85 hidden md:table-cell">{w.stack}</td>
                      <td className="py-5 text-right"><span className={`tag !text-[0.72rem] ${w.status === "Live" ? "!border-accent/50 text-accent" : ""}`}>{w.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 md:mt-20 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 rounded-[14px] border border-line bg-surface p-7 md:p-8 flex flex-col justify-between gap-8" data-reveal>
              <div>
                <p className="eyebrow eyebrow-accent mb-4">Research · MCA</p>
                <h3 className="h-sub">{research.title}</h3>
                <p className="body mt-4">{research.text}</p>
              </div>
              <div className="flex flex-wrap gap-2">{research.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
            </div>
            <div className="lg:col-span-8" data-reveal>
              <p className="eyebrow mb-4">Earlier client websites</p>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-px overflow-hidden rounded-[14px] border border-line bg-line">
                {moreClients.map((c) => (
                  <li key={c.name} className="group grid aspect-[16/9] place-items-center bg-[#EEE8DE] p-5">
                    <Image src={c.logo} alt={c.name} width={250} height={120} className="h-auto max-h-[70%] w-auto max-w-[75%] object-contain mix-blend-multiply opacity-80 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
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
