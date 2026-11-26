"use client";
import { useRef } from "react";
import { skillGroups } from "@/data/skills";
import { setActiveSkill, useActiveSkill } from "@/lib/state";
import { useReveal } from "../useReveal";

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const active = useActiveSkill();
  useReveal(ref);
  return (
    <section id="skills" ref={ref} className="section">
      <div className="shell">
        <div className="md:ml-auto md:w-[54%] lg:w-[46%]">
          <p data-reveal className="chapter label mb-6">02 — Skills</p>
          <h2 data-reveal className="h2">The<br /><span className="text-gold">toolkit.</span></h2>
          <p data-reveal className="lede mt-6 max-w-md">From the first line of HTML to the database underneath. Hover a group to see it in the studio.</p>

          <ul data-reveal className="mt-8 border-t border-ivory/10" onMouseLeave={() => setActiveSkill(-1)}>
            {skillGroups.map((g, i) => (
              <li key={g.id}>
                <button
                  onMouseEnter={() => setActiveSkill(i)} onFocus={() => setActiveSkill(i)} onBlur={() => setActiveSkill(-1)}
                  className={`group grid w-full grid-cols-[2.5rem_1fr] md:grid-cols-[2.5rem_11rem_1fr] items-baseline gap-y-2 border-b border-ivory/10 py-5 text-left transition-colors ${active === i ? "bg-ivory/[0.03]" : ""}`}>
                  <span className="font-mono text-[0.7rem] text-gold">0{i + 1}</span>
                  <span className={`text-lg font-extrabold tracking-tight transition-colors ${active === i ? "text-softgold" : ""}`}>{g.title}</span>
                  <span className="col-start-2 md:col-start-3 flex flex-wrap gap-2">
                    {g.items.map((s) => <span key={s} className="chip !text-[0.78rem] bg-ink/40">{s}</span>)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
