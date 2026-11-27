"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { finishIntro } from "@/lib/intro";
import { isReduced } from "@/lib/motion";
import { getLenis } from "@/lib/lenis";

const SEEN = "lv-intro";

/**
 * Cinematic intro: the LV® monogram draws itself in gold, then two curtains part onto the hero.
 * Once per session; skipped instantly for reduced motion; click or press any key to skip.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN) === "1"; } catch { /* ignore */ }
    if (seen || isReduced()) { setShow(false); finishIntro(); return; }

    getLenis()?.stop();
    const el = root.current!;
    const paths = Array.from(el.querySelectorAll<SVGGeometryElement>("[data-draw]"));
    const done = () => {
      try { sessionStorage.setItem(SEEN, "1"); } catch { /* ignore */ }
      getLenis()?.start();
      setShow(false);
    };
    const tl = gsap.timeline({ onComplete: done });
    paths.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.12 })
      .to("[data-fill]", { fillOpacity: 1, duration: 0.4, ease: "power1.out" }, "-=0.25")
      .to("[data-tag]", { autoAlpha: 1, y: 0, duration: 0.5, ease: "expo.out" }, "-=0.2")
      .add(() => finishIntro(), "+=0.15")
      .to("[data-mark]", { autoAlpha: 0, scale: 0.94, duration: 0.35, ease: "power2.in" })
      .to("[data-curtain=top]", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.1")
      .to("[data-curtain=bottom]", { yPercent: 100, duration: 0.9, ease: "expo.inOut" }, "<");

    const skip = () => { tl.progress(1); finishIntro(); };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("click", skip, { once: true });
    return () => { tl.kill(); window.removeEventListener("keydown", skip); };
  }, []);

  if (!show) return null;
  return (
    <div ref={root} role="status" aria-label="Loading" className="fixed inset-0 z-[300] cursor-pointer" data-scope="dark">
      <div data-curtain="top" className="absolute inset-x-0 top-0 h-1/2 bg-black" />
      <div data-curtain="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-black" />
      <div data-mark className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <svg viewBox="0 0 160 100" className="mx-auto w-[min(46vw,260px)]" fill="none" aria-hidden>
            <defs><linearGradient id="lvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7D58B" /><stop offset=".55" stopColor="#E3A847" /><stop offset="1" stopColor="#B47A22" /></linearGradient></defs>
            {/* L */}
            <path data-draw data-fill d="M18 12 h16 v58 h30 v16 H18 Z" stroke="url(#lvg)" strokeWidth="2" fill="url(#lvg)" fillOpacity="0" strokeLinejoin="round" />
            {/* V */}
            <path data-draw data-fill d="M70 12 h17 l17 52 l17 -52 h17 l-26 74 h-16 Z" stroke="url(#lvg)" strokeWidth="2" fill="url(#lvg)" fillOpacity="0" strokeLinejoin="round" />
            {/* ® */}
            <circle data-draw cx="148" cy="16" r="7" stroke="url(#lvg)" strokeWidth="1.6" />
          </svg>
          <p data-tag className="invisible mt-6 translate-y-3 text-[0.78rem] font-semibold uppercase tracking-[0.4em] text-[#F5C76B]">Logesh Velmurugan</p>
        </div>
      </div>
    </div>
  );
}
