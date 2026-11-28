"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { isReduced } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * One controller for every entrance animation on the page. Mark elements with data-anim:
 *   heading  words rise from a mask          fade   fade + rise
 *   card     lift with a slight 3D tilt      image  un-blur + settle from 1.08 scale
 *   line     timeline line draws down        pop    dots / icons pop in
 *   draw     SVG path strokes itself         count  number counts up (data-to, data-decimals, data-suffix)
 *   left / right  slide in from that side
 * Optional: data-delay="0.2" (seconds), data-parallax="-60" (px of scroll-linked drift).
 */
export default function Anim() {
  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    // split headings only after the web font has loaded, so line breaks are measured with the real font
    (document.fonts?.ready ?? Promise.resolve()).then(() => { if (!cancelled) cleanup = setup(); });
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}

function setup(): () => void {
  {
    (window as unknown as { __animReady?: boolean }).__animReady = true;
    const all = gsap.utils.toArray<HTMLElement>("[data-anim]");
    if (isReduced()) {
      gsap.set(all, { autoAlpha: 1 });
      all.filter((el) => el.dataset.anim === "count").forEach((el) => { el.textContent = fmt(el); });
      return () => {};
    }
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      all.forEach((el) => {
        const type = el.dataset.anim;
        const delay = parseFloat(el.dataset.delay ?? "0");
        const st = { trigger: el, start: "top 88%", once: true };
        const base = { delay, scrollTrigger: st };
        switch (type) {
          case "heading": {
            const s = SplitText.create(el, { type: "words,lines", mask: "lines" });
            splits.push(s);
            // gradient text does not survive being split: give each gold word its own gradient
            s.words.forEach((w) => { if ((w as HTMLElement).closest(".text-gold-grad")) (w as HTMLElement).classList.add("text-gold-grad"); });
            gsap.set(el, { autoAlpha: 1 });
            // line masks crop descenders (g, y, p): give them room below and at the sides
            (s.masks as HTMLElement[] | undefined)?.forEach((m) => { m.style.padding = "0 0.08em 0.16em"; m.style.margin = "0 -0.08em -0.16em"; });
            gsap.from(s.words, { yPercent: 115, rotate: 3, duration: 1.1, ease: "expo.out", stagger: 0.045, ...base,
              // once revealed, restore the original markup so nothing stays clipped
              onComplete: () => { s.revert(); gsap.set(el, { autoAlpha: 1 }); } });
            break;
          }
          case "card":
            gsap.fromTo(el, { autoAlpha: 0, y: 60, rotateX: 14, scale: 0.96, transformPerspective: 900, transformOrigin: "50% 100%" },
              { autoAlpha: 1, y: 0, rotateX: 0, scale: 1, duration: 1.1, ease: "expo.out", ...base });
            break;
          case "image":
            gsap.fromTo(el, { autoAlpha: 0, scale: 1.08, filter: "blur(14px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.6, ease: "expo.out", clearProps: "filter", ...base });
            break;
          case "line":
            gsap.fromTo(el, { autoAlpha: 1, scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 1.4, ease: "expo.inOut", ...base });
            break;
          case "pop":
            gsap.fromTo(el, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(2.4)", ...base });
            break;
          case "left": case "right":
            gsap.fromTo(el, { autoAlpha: 0, x: type === "left" ? -60 : 60 }, { autoAlpha: 1, x: 0, duration: 1.2, ease: "expo.out", ...base });
            break;
          case "draw": {
            const paths = el.matches("path") ? [el as unknown as SVGPathElement] : Array.from(el.querySelectorAll("path"));
            gsap.set(el, { autoAlpha: 1 });
            paths.forEach((p) => { const len = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", ...base }); });
            break;
          }
          case "count": {
            const to = parseFloat(el.dataset.to ?? "0");
            const obj = { v: 0 };
            gsap.set(el, { autoAlpha: 1 });
            el.textContent = fmt(el, 0);
            gsap.to(obj, { v: to, duration: 2, ease: "power3.out", ...base, onUpdate: () => { el.textContent = fmt(el, obj.v); } });
            break;
          }
          default:
            gsap.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", ...base });
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, { y: parseFloat(el.dataset.parallax ?? "-60"), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { window.removeEventListener("load", refresh); ctx.revert(); splits.forEach((s) => s.revert()); };
  }
}

function fmt(el: HTMLElement, v?: number) {
  const to = parseFloat(el.dataset.to ?? "0");
  const d = parseInt(el.dataset.decimals ?? "0", 10);
  return (v ?? to).toFixed(d) + (el.dataset.suffix ?? "");
}
