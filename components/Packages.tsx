"use client";
import { packages } from "@/data/site";
import { ArrowRight, Check } from "./Icons";
import { openContact } from "./ContactModal";

/** Service packages. An empty price shows "Custom quote" (set prices in data/site.ts). */
export default function Packages() {
  return (
    <section aria-labelledby="packages-title" className="py-12 md:py-16">
      <div className="wrap">
        <div className="text-center">
          <span data-anim="fade" className="badge">Work With Me</span>
          <h2 id="packages-title" data-anim="heading" className="h-section mx-auto mt-4 max-w-4xl [text-wrap:balance]">Pick a starting point, <span className="text-gold-grad">we shape the rest.</span></h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {packages.map((p, i) => (
            <article key={p.name} data-anim="card" data-delay={(i * 0.1).toFixed(2)}
              className={`card card-hover relative flex flex-col p-6 md:p-7 ${p.featured ? "border-[var(--gold)]/60 bg-[linear-gradient(180deg,var(--glow),transparent_60%)] md:-mt-3 md:mb-3" : ""}`}>
              {p.featured && <span className="absolute -top-3 left-6 rounded-full bg-[linear-gradient(90deg,rgb(var(--a)),rgb(var(--a3)))] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[rgb(var(--on-accent))]">Most popular</span>}
              <h3 className="text-[1.25rem] font-extrabold">{p.name}</h3>
              <p className="mt-1 text-[0.9rem] text-[var(--muted)]">{p.for}</p>
              <p className="mt-5 text-[1.7rem] font-extrabold tracking-[-0.02em]">{p.price ? <><span className="text-[0.85rem] font-semibold text-[var(--muted)]">from </span>{p.price}</> : <span className="text-gold-grad">Custom quote</span>}</p>
              <ul className="mt-5 space-y-3 border-t border-[var(--border)] pt-5 text-[0.92rem]">
                {p.items.map((it) => <li key={it} className="flex items-start gap-3"><Check className="mt-0.5 shrink-0" />{it}</li>)}
              </ul>
              <div className="mt-auto pt-7"><button type="button" onClick={openContact} className={`btn w-full !min-h-[2.7rem] !text-[0.86rem] ${p.featured ? "btn-gold" : "btn-line"}`}>Get a quote <ArrowRight /></button></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
