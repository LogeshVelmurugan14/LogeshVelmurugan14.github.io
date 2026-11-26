"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { site, stats } from "@/data/site";
import { scrollToId } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/motion";

const LINES: { text: string; gold?: boolean }[] = [
  { text: "Designing" },
  { text: "and building" },
  { text: "digital" },
  { text: "experiences.", gold: true },
];

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ready || reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".mask > span", { yPercent: 105, duration: 1.2, stagger: 0.08 })
        .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 0.9, stagger: 0.07 }, "-=0.8")
        .from("[data-hero-line]", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut" }, "-=1.1");
    }, ref);
    return () => ctx.revert();
  }, [ready, reduced]);

  return (
    <section id="intro" ref={ref} className="relative flex min-h-[100svh] flex-col justify-end md:justify-center pt-24 pb-8 md:pb-20">
      <div className="shell relative">
        <div className="md:max-w-[56%] lg:max-w-[52%]">
          <div data-hero-fade className="mb-6 md:mb-8 flex items-center gap-3">
            <span className="dot-live" aria-hidden />
            <span className="label-muted !text-ivory/80">Available for freelance work</span>
          </div>

          <h1 className="display">
            <span className="sr-only">Designing and building digital experiences.</span>
            {LINES.map((l) => (
              <span key={l.text} aria-hidden className="mask">
                <span className={l.gold ? "text-gold" : ""}>{l.text}</span>
              </span>
            ))}
          </h1>

          <div data-hero-line className="rule my-7 md:my-9 max-w-[34rem] !bg-gold/40" />

          <p data-hero-fade className="lede max-w-[34rem]">
            I&apos;m <span className="text-ivory font-semibold">Logesh Velmurugan</span> — a developer creating modern websites, interactive applications and meaningful digital experiences.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-gold" onClick={() => scrollToId("projects")}>Explore My Work <span className="arrow">→</span></button>
            <button className="btn btn-ghost" onClick={() => scrollToId("contact")}>Let&apos;s Connect</button>
          </div>
        </div>

        {/* bottom meta bar */}
      </div>
      <div className="shell mt-10 md:mt-0 md:absolute md:inset-x-0 md:bottom-7">
        <div data-hero-fade className="flex flex-wrap items-end justify-between gap-6 border-t border-ivory/10 pt-5">
          <dl className="flex gap-8 md:gap-12">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="label-muted mt-1 !text-[0.6rem]">{s.label}</dt>
                <dd className="text-xl md:text-2xl font-extrabold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="hidden md:flex items-center gap-3 label-muted">
            <span>{site.location}</span>
            <span className="h-px w-8 bg-gold/50" />
            <span>Scroll to explore ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
