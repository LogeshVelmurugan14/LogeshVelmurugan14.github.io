"use client";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { getLenis, scrollToId } from "@/lib/lenis";

/** Tracks which section is in view (for the active nav state). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const IDS = nav.map((n) => n.id);

export default function Header() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // background after scrolling; hide when scrolling down, show when scrolling up
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // mobile menu: lock scroll, Esc to close, focus trap
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== "Tab" || !menuRef.current) return;
      const f = [toggleRef.current, ...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"))].filter(Boolean) as HTMLElement[];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; lenis?.start(); };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); scrollToId(id); };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ${hidden && !open ? "-translate-y-full" : ""} ${scrolled || open ? "bg-bg/85 backdrop-blur-xl border-b border-line" : "border-b border-transparent"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        {/* Brand */}
        <a href="#top" onClick={go("top")} className="flex items-center gap-3 shrink-0" aria-label={`${site.name} — home`}>
          <span aria-hidden className="grid h-10 w-10 place-items-center rounded-[10px] bg-paper text-bg text-[0.95rem] font-extrabold tracking-tight">LV</span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-extrabold tracking-tight">Logesh Velmurugan</span>
            <span className="block text-[0.75rem] text-muted">{site.role}</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? "location" : undefined}
                  className={`relative block px-4 py-2 text-[0.92rem] font-semibold transition-colors ${active === n.id ? "text-paper" : "text-muted hover:text-paper"}`}>
                  {n.label}
                  <span aria-hidden className={`absolute left-4 right-4 -bottom-0.5 h-[2px] rounded-full bg-accent transition-transform duration-300 origin-left ${active === n.id ? "scale-x-100" : "scale-x-0"}`} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={site.resume} download className="btn btn-outline !min-h-[2.6rem] !px-4 !text-[0.85rem]">Résumé <span className="ico" aria-hidden>↓</span></a>
          <a href="#contact" onClick={go("contact")} className="btn btn-primary !min-h-[2.6rem] !px-5 !text-[0.85rem]">Contact me <span className="ico" aria-hidden>↗</span></a>
        </div>

        {/* Mobile toggle */}
        <button ref={toggleRef} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav"
          className="lg:hidden flex h-11 items-center gap-3 rounded-full border border-line px-4 text-[0.85rem] font-semibold">
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-2.5 w-4">
            <span className={`absolute left-0 h-[1.5px] w-4 bg-paper transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-4 bg-paper transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div id="mobile-nav" ref={menuRef} hidden={!open} className="lg:hidden h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-bg">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between py-8">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} className="border-b border-line">
                <a href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? "location" : undefined} className="flex items-baseline justify-between py-5">
                  <span className={`text-[2.1rem] font-extrabold tracking-[-0.04em] ${active === n.id ? "text-accent" : ""}`}>{n.label}</span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-4">
            <a href={`mailto:${site.email}`} className="block break-all text-lg font-semibold">{site.email}</a>
            <div className="flex flex-wrap gap-3">
              <a href={site.resume} download className="btn btn-outline">Download résumé ↓</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">LinkedIn ↗</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub ↗</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
