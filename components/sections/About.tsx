"use client";
import { useRef } from "react";
import { stats } from "@/data/site";
import { useReveal } from "../useReveal";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="about" ref={ref} className="section">
      <div className="mx-auto w-full max-w-7xl">
        <div className="md:ml-auto md:w-[52%] panel p-6 md:p-10">
          <p data-reveal className="label mb-4">01 — About</p>
          <h2 data-reveal className="text-4xl md:text-6xl font-extrabold tracking-tight">BEHIND THE <span className="text-gold">CODE.</span></h2>
          <div data-reveal className="mt-6 space-y-4 text-stone leading-relaxed">
            <p>I&apos;m a web developer from Coimbatore. I build websites and web applications end to end: the interface people see and the backend that keeps it running.</p>
            <p>My work spans a frontend internship, freelance projects and professional experience — over 1.5 years combined and 35+ live projects. I hold a B.Com and an MCA, and I&apos;m currently learning Java Full Stack.</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="rounded-xl border border-gold/15 bg-ink/50 p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-xl md:text-2xl font-extrabold text-softgold">{s.value}</dd>
                <p className="label !text-stone !tracking-[0.08em] mt-1 !text-[0.6rem]" aria-hidden>{s.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
