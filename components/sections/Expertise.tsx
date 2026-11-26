"use client";
import { useRef } from "react";
import { skillGroups } from "@/data/skills";
import { useReveal } from "../useReveal";

export default function Expertise() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="expertise" ref={ref} aria-labelledby="expertise-title" className="section border-t border-line">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12 md:mb-16" data-reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-accent mb-5">03 — Technical expertise</p>
            <h2 id="expertise-title" className="h-section">The stack<br />I ship with.</h2>
          </div>
          <p className="body-lg lg:col-span-5">Tools I use in client work every week, grouped by where they sit in a project. No percentage bars — the work above is the evidence.</p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {skillGroups.map((g, i) => (
            <div key={g.id} className="group relative bg-bg p-7 md:p-9 transition-colors hover:bg-surface">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[1.6rem] font-extrabold tracking-[-0.03em]">{g.title}</h3>
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{g.note}</p>
              <ul className="mt-8 space-y-0">
                {g.items.map((s) => (
                  <li key={s} className="flex items-center justify-between border-t border-line py-3 text-[1.05rem] font-semibold">
                    {s}
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-paper/20 transition-colors group-hover:bg-accent" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
