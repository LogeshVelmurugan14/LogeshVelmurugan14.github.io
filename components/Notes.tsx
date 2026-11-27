"use client";
import { notes } from "@/data/site";
import { ExternalArrow } from "./Icons";

/** Short notes / blog posts. Renders nothing until notes are added to data/site.ts. */
export default function Notes() {
  if (!notes.length) return null;
  const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section aria-labelledby="notes-title" className="py-12 md:py-16">
      <div className="wrap">
        <span data-anim="fade" className="badge">Notes</span>
        <h2 id="notes-title" data-anim="heading" className="h-section mt-4">Things I&apos;ve <span className="text-gold-grad">learned lately.</span></h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {notes.map((n, i) => {
            const inner = (
              <>
                <time dateTime={n.date} className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[var(--gold-2)]">{fmt(n.date)}</time>
                <h3 className="mt-3 text-[1.15rem] font-bold leading-snug">{n.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--muted)]">{n.summary}</p>
                {n.href && <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.85rem] font-semibold text-[var(--gold-2)]">Read <ExternalArrow /></span>}
              </>
            );
            return n.href
              ? <a key={n.title} href={n.href} target="_blank" rel="noopener" data-anim="card" data-delay={(i * 0.08).toFixed(2)} className="card card-hover flex flex-col p-6">{inner}</a>
              : <article key={n.title} data-anim="card" data-delay={(i * 0.08).toFixed(2)} className="card flex flex-col p-6">{inner}</article>;
          })}
        </div>
      </div>
    </section>
  );
}
