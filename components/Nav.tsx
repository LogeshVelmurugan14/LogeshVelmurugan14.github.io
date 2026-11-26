"use client";
import { useEffect, useState } from "react";
import { scrollToId } from "@/lib/lenis";
import { SCENE_IDS, useScene } from "@/lib/state";
import { setReducedMotion, useReducedMotion } from "@/lib/motion";
import { site } from "@/data/site";

const LABELS = ["Intro", "About", "Skills", "Work", "Journey", "Contact"];

export default function Nav() {
  const scene = useScene();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const go = (id: string) => { setOpen(false); scrollToId(id); };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-[background,border-color] duration-500 ${scrolled ? "bg-ink/70 backdrop-blur-md border-b border-ivory/[0.06]" : "border-b border-transparent"}`}>
      <nav aria-label="Primary" className="shell flex h-16 md:h-[4.5rem] items-center justify-between gap-6">
        <button onClick={() => go("intro")} className="group flex items-center gap-3" aria-label="Logesh Velmurugan — back to top">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/50 text-[0.8rem] font-extrabold tracking-tight transition-colors group-hover:border-gold">
            <span>L<span className="text-gold">V</span></span>
          </span>
          <span className="hidden sm:block text-left leading-none">
            <span className="block text-[0.82rem] font-extrabold tracking-[0.14em]">LOGESH VELMURUGAN</span>
            <span className="label-muted mt-1 block !text-[0.6rem]">{site.role} · Coimbatore</span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-ivory/10 bg-ink/40 px-2 py-1.5 backdrop-blur-md">
          {SCENE_IDS.slice(1).map((id, i) => {
            const active = scene === i + 1;
            return (
              <li key={id}>
                <button onClick={() => go(id)} aria-current={active ? "true" : undefined}
                  className={`rounded-full px-4 py-1.5 text-[0.8rem] font-semibold transition-colors ${active ? "bg-ivory/[0.08] text-softgold" : "text-stone hover:text-ivory"}`}>
                  <span className="font-mono text-[0.62rem] mr-1.5 opacity-60">0{i + 1}</span>{LABELS[i + 1]}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <button onClick={() => setReducedMotion(!reduced)} aria-pressed={reduced} className="label-muted hover:!text-ivory transition-colors">
            Motion {reduced ? "off" : "on"}
          </button>
          <button onClick={() => go("contact")} className="btn btn-gold !py-2.5 !px-5 !text-[0.8rem]">Let&apos;s talk <span className="arrow">→</span></button>
        </div>

        <button className="lg:hidden flex items-center gap-2 label !text-ivory" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-ivory transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-5 bg-ivory transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ink/95 backdrop-blur-xl">
          <ul className="shell pt-8 space-y-1">
            {SCENE_IDS.map((id, i) => (
              <li key={id} className="border-b border-ivory/[0.08]">
                <button className="flex w-full items-baseline gap-4 py-4 text-left" onClick={() => go(id)}>
                  <span className="label">0{i}</span>
                  <span className="text-3xl font-extrabold tracking-tight uppercase">{LABELS[i]}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="shell mt-8 flex flex-wrap items-center gap-4">
            <a className="btn btn-gold" href={`mailto:${site.email}`}>Email me <span className="arrow">→</span></a>
            <button className="label-muted" onClick={() => setReducedMotion(!reduced)}>Motion {reduced ? "off" : "on"}</button>
          </div>
        </div>
      )}
    </header>
  );
}
