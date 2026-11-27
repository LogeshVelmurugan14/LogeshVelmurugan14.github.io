"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { cardTag, featured, projects, workedOn, type Project } from "@/data/projects";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalArrow } from "./Icons";
import { Tilt } from "./Decor";

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Carousel({ items, label }: { items: Project[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const by = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * ((el.querySelector("li")?.clientWidth ?? 280) + 16), behavior: "smooth" });
  };
  const arrow = "absolute top-[42%] z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[rgba(227,168,71,.55)] bg-[rgba(10,10,10,.85)] text-[var(--ivory)] transition-all duration-300 hover:scale-110 hover:bg-[var(--gold)] hover:text-[#1b1205] md:grid";
  return (
    <div className="relative min-w-0">
      <button type="button" onClick={() => by(-1)} aria-label={`Previous: ${label}`} className={`${arrow} -left-5`}><ChevronLeft /></button>
      <ul ref={track} aria-label={label} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto py-3">
        {items.map((p, i) => (
          <li key={p.slug} data-anim="card" data-delay={(0.1 * i).toFixed(2)} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-2rem)/3)]">
            <Tilt max={7}>
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="card card-hover group block p-2.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-white">
                  <Image src={p.images.full} alt={`${p.title} website`} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 78vw" className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex items-end justify-between gap-3 px-1.5 pb-1 pt-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{p.title}</p>
                    <p className="mt-0.5 truncate text-[0.8rem] text-[var(--muted)]">{cardTag(p)}</p>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[rgba(227,168,71,.35)] text-[var(--gold-2)] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[var(--gold)] group-hover:text-[#1b1205]">
                    <ExternalArrow /><span className="sr-only">Opens {host(p.liveUrl)} in a new tab</span>
                  </span>
                </div>
              </a>
            </Tilt>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => by(1)} aria-label={`Next: ${label}`} className={`${arrow} -right-5`}><ChevronRight /></button>
    </div>
  );
}

function Row({ id, badge, title, text, items, onAll, all }: { id: string; badge: string; title: React.ReactNode; text: string; items: Project[]; onAll: () => void; all: boolean }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_2fr] lg:gap-10">
      <div>
        <span data-anim="fade" className="badge">{badge}</span>
        <h2 id={id} data-anim="heading" className="h-section mt-4 !text-[clamp(1.8rem,2.6vw,2.5rem)]">{title}</h2>
        <p data-anim="fade" data-delay="0.15" className="mt-3 max-w-[22rem] text-[0.95rem] leading-relaxed text-[var(--ivory)]/75">{text}</p>
        <div data-anim="fade" data-delay="0.25" className="mt-6">
          <button type="button" onClick={onAll} aria-expanded={all} aria-controls="all-projects" className="btn btn-line !min-h-[2.6rem] !text-[0.82rem]">{all ? "Hide All Projects" : "View All Projects"} <ArrowRight /></button>
        </div>
      </div>
      <Carousel items={items} label={badge} />
    </div>
  );
}

export default function Projects() {
  const [all, setAll] = useState(false);
  const toggle = () => setAll((v) => !v);
  return (
    <section id="projects" aria-label="Projects" className="relative py-12 md:py-16">
      <div className="wrap space-y-16 md:space-y-20">
        <Row id="worked-title" badge="Worked On" title={<>Turning Ideas<br />Into Impact.</>} text="From small ideas to large-scale solutions — here's what I've worked on." items={workedOn} onAll={toggle} all={all} />
        <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-[rgba(227,168,71,.35)] to-transparent" />
        <Row id="featured-title" badge="Projects" title="My Featured Projects." text="A selection of my best work across web development and digital solutions." items={featured} onAll={toggle} all={all} />

        {all && (
          <div id="all-projects" className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.slug} className="card p-6" aria-labelledby={`pd-${p.slug}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="badge !text-[0.7rem]">{p.category}</span>
                    <h3 id={`pd-${p.slug}`} className="mt-3 text-xl font-bold">{p.title}</h3>
                  </div>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-[2.3rem] !px-4 !text-xs">Live Site <ExternalArrow /></a>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ivory)]/80">{p.overview}</p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--gold-2)]">Challenge</dt><dd className="mt-1 text-[var(--muted)]">{p.challenge}</dd></div>
                  <div><dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--gold-2)]">Solution</dt><dd className="mt-1 text-[var(--muted)]">{p.solution}</dd></div>
                </dl>
                <p className="mt-4 text-xs text-[var(--muted)]">{p.stack.join(" · ")}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
