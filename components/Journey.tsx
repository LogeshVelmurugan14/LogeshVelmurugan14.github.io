"use client";
import Image from "next/image";
import { journey, media } from "@/data/site";
import { GoldStreaks } from "./Decor";

export default function Journey() {
  return (
    <section id="experience" aria-labelledby="journey-title" className="relative overflow-hidden py-12 md:py-16">
      <GoldStreaks variant={1} className="bottom-0 right-0 h-[80%] w-[70%] opacity-60" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span data-anim="fade" className="badge">My Professional Journey</span>
          <h2 id="journey-title" data-anim="heading" className="h-section mt-4">Growing, Learning, Building.</h2>
          <p data-anim="fade" data-delay="0.15" className="mt-3 text-[var(--ivory)]/75">A timeline of my career and achievements.</p>
          <div data-anim="image" data-delay="0.2" data-parallax="-25" className="stage mt-6 w-[min(100%,520px)]">
            <Image src={media.chart} alt="Golden bars rising with an upward arrow" width={1536} height={1024} sizes="(min-width: 1024px) 34vw, 90vw" className="feather h-auto w-full" />
          </div>
        </div>
        <ol className="relative space-y-10 pl-12">
          <span aria-hidden data-anim="line" className="absolute bottom-3 left-[13px] top-3 w-[2px] rounded-full bg-gradient-to-b from-[rgb(var(--a2))] via-[rgb(var(--a))] to-[rgb(var(--a)/.15)]" />
          {journey.map((j, i) => (
            <li key={j.title} data-anim="right" data-delay={(0.15 + i * 0.18).toFixed(2)} className="relative">
              <span aria-hidden className="absolute -left-12 top-0.5 grid h-7 w-7 place-items-center rounded-full bg-[radial-gradient(circle,rgb(var(--a3)),rgb(var(--a4)))] shadow-[0_0_8px_rgb(var(--a)/.35)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[rgb(var(--on-accent))]" />
              </span>
              <p className="text-[0.85rem] text-[var(--muted)]">{j.period}</p>
              <p className="mt-1 text-lg font-bold">{j.title}</p>
              <p className="text-[0.9rem] text-[var(--ivory)]/75">{j.org}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
