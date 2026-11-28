"use client";
import Image from "next/image";
import { education, media } from "@/data/site";
import { Orbit, Tilt } from "./Decor";

const glyph: Record<string, string> = {
  cap: "M12 4 2 9l10 5 8-4v6h2V9zM6 12.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.8l-6 3z",
  code: "M8.6 16.6 4 12l4.6-4.6L10 8.8 6.8 12l3.2 3.2zm6.8 0L14 15.2l3.2-3.2L14 8.8l1.4-1.4L20 12z",
  gear: "M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7 7 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7 7 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7 7 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7 7 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z",
};

/** Education: books as the centrepiece, three rich timeline cards with everything visible. */
export default function Education() {
  return (
    <section id="education" aria-labelledby="edu-title" className="relative overflow-hidden py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_55%_at_20%_60%,rgb(var(--a)/.13),transparent_70%)]" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
        <div>
          <span data-anim="fade" className="badge">Education</span>
          <h2 id="edu-title" data-anim="heading" className="h-section mt-4">My <span className="text-gold-grad">Academic Journey.</span></h2>
          <p data-anim="fade" data-delay="0.15" className="mt-4 max-w-md leading-relaxed text-[var(--ivory)]/75">Building a strong foundation for a successful career: from commerce to computer applications to full stack engineering.</p>
          <div className="relative mx-auto mt-10 w-[min(100%,440px)] lg:mx-0">
            <Orbit className="bottom-[2%] left-1/2 w-[118%] -translate-x-1/2" />
            <div data-anim="image" data-delay="0.2" data-parallax="-35" className="stage float relative">
              <Image src={media.books} alt="Stacked books with a graduation cap" width={1312} height={1199} sizes="(min-width: 1024px) 30vw, 80vw" className="feather h-auto w-full" />
            </div>
          </div>
        </div>

        <ol className="relative space-y-6 pl-10 md:pl-14">
          <span aria-hidden data-anim="line" className="absolute bottom-6 left-[15px] top-6 w-[2px] rounded-full bg-gradient-to-b from-[rgb(var(--a2))] via-[rgb(var(--a))] to-[rgb(var(--a)/.10)] md:left-[23px]" />
          {education.map((e, i) => (
            <li key={e.title} className="relative" data-anim="card" data-delay={(0.15 * i).toFixed(2)}>
              <span aria-hidden className="absolute -left-10 top-7 grid h-8 w-8 place-items-center rounded-full bg-[radial-gradient(circle,rgb(var(--a3)),rgb(var(--a4)))] shadow-[0_0_8px_rgb(var(--a)/.35)] md:-left-14 md:h-12 md:w-12">
                <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-6 md:w-6" fill="rgb(var(--on-accent))"><path d={glyph[e.icon]} fillRule="evenodd" /></svg>
              </span>
              <Tilt max={5}>
                <article className="card card-hover group overflow-hidden p-6 md:p-7">
                  <span aria-hidden className="pointer-events-none absolute -bottom-4 right-5 select-none whitespace-nowrap text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-[rgb(var(--a)/.07)] transition-colors duration-500 group-hover:text-[rgb(var(--a)/.14)]">{e.short}</span>
                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[var(--gold-2)]">{e.years}</span>
                    <span className="rounded-full border border-[var(--border-strong)] bg-[var(--glow)] px-3 py-1 text-[0.72rem] font-semibold text-[var(--gold-2)]">{e.tag}</span>
                  </div>
                  <h3 className="relative mt-3 text-[1.3rem] font-extrabold tracking-[-0.02em] md:text-[1.45rem]">{e.title}</h3>
                  <p className="relative mt-1 text-[0.9rem] text-[var(--ivory)]/70">{e.org}</p>
                  <p className="relative mt-3 text-[0.92rem] leading-relaxed text-[var(--muted)]">{e.note}</p>
                </article>
              </Tilt>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
