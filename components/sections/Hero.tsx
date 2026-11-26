"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { facts, site } from "@/data/site";
import { projects } from "@/data/projects";
import { scrollToId } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/motion";
import { BrowserFrame, PhoneFrame } from "../Devices";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const p = projects[idx];

  // rotate the live-site showcase
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % projects.length), 5000);
    return () => window.clearInterval(t);
  }, [reduced]);

  // entrance
  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from("[data-line] > span", { yPercent: 110, duration: 1.15, stagger: 0.1 })
        .from("[data-fade]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.75")
        .from("[data-visual]", { y: 40, opacity: 0, duration: 1.1 }, "-=0.9");
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToId(id); };

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="relative pt-[calc(72px+2.5rem)] md:pt-[calc(72px+3.5rem)] pb-16 md:pb-24">
      <div className="wrap">
        {/* meta row */}
        <div data-fade className="grid grid-cols-2 md:grid-cols-3 gap-4 border-b border-line pb-5">
          <p className="eyebrow"><span className="text-accent">●</span>&nbsp; {site.currentRole}</p>
          <p className="eyebrow hidden md:block md:text-center">{site.location}</p>
          <p className="eyebrow text-right">Portfolio ’26</p>
        </div>

        {/* name */}
        <h1 id="hero-title" className="mt-6 md:mt-8 font-extrabold uppercase leading-[0.84] tracking-[-0.055em] text-[13.4cqi]">
          <span className="sr-only">Logesh Velmurugan — {site.role}</span>
          <span data-line aria-hidden className="block overflow-hidden pb-[0.04em]"><span className="block">Logesh</span></span>
          <span data-line aria-hidden className="block overflow-hidden pb-[0.04em]"><span className="block">Velmurugan<span className="text-accent">.</span></span></span>
        </h1>

        <div className="mt-10 md:mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          {/* intro */}
          <div className="lg:col-span-5 lg:pt-2">
            <p data-fade className="h-sub">
              {site.role}<span className="text-muted"> building websites businesses actually run on.</span>
            </p>
            <p data-fade className="body-lg mt-6 max-w-[34rem]">
              I design and develop responsive websites, Shopify stores and Next.js applications for real clients —
              from the first homepage to live-site performance and SEO.
            </p>
            <div data-fade className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" onClick={go("work")} className="btn btn-primary">View my work <span className="ico" aria-hidden>→</span></a>
              <a href="#contact" onClick={go("contact")} className="btn btn-outline">Contact me</a>
              <a href={site.resume} download className="link ml-1 inline-flex min-h-[3rem] items-center gap-2 px-1 text-[0.92rem] font-semibold">Download résumé <span aria-hidden>↓</span></a>
            </div>

            <dl data-fade className="mt-12 grid grid-cols-3 border-t border-line">
              {facts.map((f, i) => (
                <div key={f.label} className={`pt-5 pr-3 ${i > 0 ? "pl-4 border-l border-line" : ""}`}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-[-0.04em] leading-none">{f.value}<span className="text-accent">{f.unit}</span></span>
                    <span className="mt-2 block text-[0.78rem] leading-snug text-muted">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p data-fade className="mt-4 font-mono text-[0.68rem] text-muted/70">Weone Digital annual report · Dec 2025 – Nov 2026</p>
          </div>

          {/* live work showcase */}
          <div data-visual className="lg:col-span-7">
            <div className="relative pb-10 pl-0 sm:pl-10 md:pl-16">
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Open ${p.title} live site (new tab)`}>
                <div key={p.slug} className="animate-[fade_.7s_ease]">
                  <BrowserFrame src={p.images.full} url={p.liveUrl!.replace(/^https:\/\//, "").replace(/\/$/, "")} alt={`${p.title} website`} priority />
                </div>
              </a>
              <div key={`m-${p.slug}`} className="absolute bottom-0 left-0 w-[26%] max-w-[190px] animate-[fade_.7s_ease] hidden sm:block">
                <PhoneFrame src={p.images.mobile} alt={`${p.title} on mobile`} />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 sm:pl-10 md:pl-16">
              <p className="text-sm"><span className="text-muted">Live now — </span><span className="font-semibold">{p.title}</span><span className="text-muted"> · {p.category}</span></p>
              <div className="flex gap-1.5" role="tablist" aria-label="Showcased project">
                {projects.map((q, i) => (
                  <button key={q.slug} role="tab" aria-selected={i === idx} aria-label={q.title} onClick={() => setIdx(i)}
                    className="grid h-8 w-8 place-items-center">
                    <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === idx ? "w-6 bg-accent" : "w-1.5 bg-paper/30"}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
