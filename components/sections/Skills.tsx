"use client";
import { useRef } from "react";
import { skillGroups } from "@/data/skills";
import { setActiveSkill } from "@/lib/state";
import { useReveal } from "../useReveal";

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="skills" ref={ref} className="section">
      <div className="mx-auto w-full max-w-7xl">
        <div className="md:ml-auto md:w-[56%]">
          <p data-reveal className="label mb-4">02 — Skills</p>
          <h2 data-reveal className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">THE <span className="text-gold">TOOLKIT.</span></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <div key={g.id} data-reveal tabIndex={0}
                onMouseEnter={() => setActiveSkill(i)} onMouseLeave={() => setActiveSkill(-1)}
                onFocus={() => setActiveSkill(i)} onBlur={() => setActiveSkill(-1)}
                className="panel p-5 transition-colors hover:border-gold/60">
                <h3 className="label mb-3">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full border border-stone/30 px-3 py-1 text-sm text-ivory">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
