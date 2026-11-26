"use client";
import { useRef } from "react";
import { education, work, type Entry } from "@/data/experience";
import { useReveal } from "../useReveal";

function Row({ e }: { e: Entry }) {
  return (
    <li className="grid gap-4 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:gap-10" data-reveal>
      <div>
        <p className={`font-mono text-[0.8rem] ${e.current ? "text-accent" : "text-muted"}`}>{e.period}</p>
        {e.current && <p className="mt-2 inline-flex items-center gap-2 text-xs text-paper/80"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />Current</p>}
      </div>
      <div>
        <h4 className="text-[clamp(1.3rem,2vw,1.6rem)] font-extrabold tracking-[-0.03em] leading-tight">{e.title}</h4>
        <p className="mt-1 text-muted">{e.org}{e.place ? `, ${e.place}` : ""}</p>
        <ul className="mt-5 space-y-2.5">
          {e.points.map((pt) => <li key={pt} className="flex gap-3 text-[0.97rem] leading-relaxed text-paper/85"><span aria-hidden className="mt-[0.72em] h-px w-3 shrink-0 bg-accent" />{pt}</li>)}
        </ul>
        {e.tags && <div className="mt-5 flex flex-wrap gap-2">{e.tags.map((t) => <span key={t} className="tag !text-[0.75rem]">{t}</span>)}</div>}
      </div>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="experience" ref={ref} aria-labelledby="experience-title" className="section border-t border-line">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(72px+3rem)]" data-reveal>
            <p className="eyebrow eyebrow-accent mb-5">04 — Experience</p>
            <h2 id="experience-title" className="h-section">Where I&apos;ve<br />worked.</h2>
            <p className="body mt-6 max-w-sm">Agency work for real clients at Weone Digital, alongside a Master&apos;s in Computer Applications and an ongoing Java Full Stack certification.</p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <h3 className="eyebrow mb-2">Work</h3>
          <ol className="border-b border-line">{work.map((e) => <Row key={e.id} e={e} />)}</ol>
          <h3 className="eyebrow mt-14 mb-2">Education & certification</h3>
          <ol className="border-b border-line">{education.map((e) => <Row key={e.id} e={e} />)}</ol>
        </div>
      </div>
    </section>
  );
}
