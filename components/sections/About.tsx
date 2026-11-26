"use client";
import { useRef } from "react";
import Image from "next/image";
import { languages, services, site } from "@/data/site";
import { useReveal } from "../useReveal";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="section border-t border-line bg-surface">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* portrait column */}
        <div className="lg:col-span-4" data-reveal>
          <figure className="relative overflow-hidden rounded-[14px] bg-[#EEE8DE] max-w-[420px]">
            <Image src={site.portrait} alt="Portrait of Logesh Velmurugan" width={600} height={600} sizes="(min-width: 1024px) 25vw, 80vw" className="w-full h-auto" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-bg/85 to-transparent p-4 pt-16">
              <span className="text-sm font-bold">Logesh Velmurugan</span>
              <span className="font-mono text-[0.68rem] text-paper/80">{site.location}</span>
            </figcaption>
          </figure>
          <dl className="mt-8 max-w-[420px] divide-y divide-line border-y border-line text-sm">
            {[
              ["Currently", site.currentRole],
              ["Education", "MCA · Karpagam Academy, 2025"],
              ["Learning", "Java Full Stack · ExcelR"],
              ["Languages", languages.join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3.5">
                <dt className="eyebrow pt-0.5">{k}</dt><dd className="text-paper/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* story */}
        <div className="lg:col-span-8">
          <p className="eyebrow eyebrow-accent mb-5" data-reveal>02 — About</p>
          <h2 id="about-title" className="h-section" data-reveal>From page builds<br className="hidden sm:block" /> to complete products.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10" data-reveal>
            <p className="body-lg">
              I&apos;m a web developer at <span className="text-paper">Weone Digital</span> in Coimbatore. I started as a frontend developer, turning
              the UI/UX team&apos;s designs into responsive HTML, CSS and JavaScript, and took my first client sites live.
            </p>
            <p className="body-lg">
              Since then I&apos;ve moved on to complete websites in <span className="text-paper">WordPress</span>, stores in <span className="text-paper">Shopify and Liquid</span>,
              and <span className="text-paper">Next.js</span> applications. I also look after the agency&apos;s own website, dashboard and CRM, and I keep client sites fast.
            </p>
          </div>

          <div className="mt-14" data-reveal>
            <p className="eyebrow mb-5">What I do</p>
            <ul className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
              {services.map((s, i) => (
                <li key={s.title} className="bg-surface p-6 transition-colors hover:bg-surface2">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
