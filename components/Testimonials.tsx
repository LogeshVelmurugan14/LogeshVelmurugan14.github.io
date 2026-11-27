"use client";
import { testimonials } from "@/data/site";

/** Client quotes. Renders nothing until real quotes are added to data/site.ts. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="quotes-title" className="py-12 md:py-16">
      <div className="wrap">
        <span data-anim="fade" className="badge">Kind Words</span>
        <h2 id="quotes-title" data-anim="heading" className="h-section mt-4">What clients <span className="text-gold-grad">say.</span></h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name + i} data-anim="card" data-delay={(i * 0.08).toFixed(2)} className="card flex flex-col p-6">
              <span aria-hidden className="text-gold-grad text-[3rem] font-extrabold leading-none">&ldquo;</span>
              <blockquote className="mt-1 leading-relaxed text-[var(--ivory)]/85">{t.quote}</blockquote>
              <figcaption className="mt-auto pt-5"><p className="font-bold">{t.name}</p><p className="text-[0.85rem] text-[var(--muted)]">{t.role}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
