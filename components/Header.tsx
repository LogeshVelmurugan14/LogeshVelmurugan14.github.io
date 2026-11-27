"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav } from "@/data/site";
import { getLenis } from "@/lib/lenis";
import { wipeTo } from "./PageWipe";
import { isReduced } from "@/lib/motion";
import { ArrowRight } from "./Icons";
import { openContact } from "./ContactModal";
import ThemeToggle from "./ThemeToggle";

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`text-gold-grad font-extrabold tracking-[-0.06em] ${className}`}>LV<sup className="ml-0.5 align-super text-[0.45em]">®</sup></span>
);

export default function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isReduced() && root.current) gsap.from(root.current, { yPercent: -100, autoAlpha: 0, duration: 1.1, ease: "expo.out", delay: 0.1 });
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", on); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key === "Tab" && menu.current) {
        const f = [toggle.current!, ...Array.from(menu.current.querySelectorAll<HTMLElement>("a,button"))];
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; getLenis()?.start(); };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); wipeTo(id); };

  return (
    <header ref={root} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${scrolled || open ? "border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl" : "border-b border-transparent [html[data-theme=light]_&]:bg-[var(--header-bg)] [html[data-theme=light]_&]:backdrop-blur-xl"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#home" onClick={go("home")} aria-label="Logesh Velmurugan, home"><Logo className="text-[1.75rem]" /></a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.86rem]">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? "location" : undefined}
                  className={`group relative block py-2 font-medium transition-colors duration-300 ${active === n.id ? "text-[var(--gold-2)]" : "text-[var(--ivory)]/85 hover:text-[var(--ivory)]"}`}>
                  {n.label}
                  <span aria-hidden className={`absolute -bottom-0.5 left-1/2 h-[2px] w-full -translate-x-1/2 rounded-full bg-[var(--gold)] transition-transform duration-500 ${active === n.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"}`} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button type="button" onClick={openContact} className="btn btn-line max-lg:!hidden !min-h-[2.4rem] !text-[0.82rem]">Let&apos;s Connect <ArrowRight /></button>
        <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-strong)] lg:hidden">
          <span aria-hidden className="relative block h-2.5 w-5">
            <span className={`absolute left-0 h-[1.5px] w-5 bg-[var(--ivory)] transition-transform duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-5 bg-[var(--ivory)] transition-transform duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
          </span>
        </button>
        </div>
      </div>
      <div id="mobile-menu" ref={menu} hidden={!open} className="h-[calc(100dvh-72px)] overflow-y-auto bg-[var(--bg)] lg:hidden">
        <nav aria-label="Mobile" className="wrap py-6">
          <ul>
            {nav.map((n) => (
              <li key={n.id} className="border-b border-[var(--border)]">
                <a href={`#${n.id}`} onClick={go(n.id)} className={`flex items-center justify-between py-4 text-2xl font-bold ${active === n.id ? "text-gold-grad" : ""}`}>{n.label}<ArrowRight /></a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => { setOpen(false); openContact(); }} className="btn btn-gold mt-8">Let&apos;s Connect <ArrowRight /></button>
        </nav>
      </div>
    </header>
  );
}
