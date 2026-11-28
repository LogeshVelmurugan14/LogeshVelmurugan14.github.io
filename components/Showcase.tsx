"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isReduced } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Screenshots of this portfolio at each breakpoint (public/media/showcase-*.jpg). */
const SCREENS = { desktop: "/media/showcase-desktop.jpg", tablet: "/media/showcase-tablet.jpg", mobile: "/media/showcase-mobile.jpg" };

const POINTS = [
  { k: "Desktop", v: "1440px and up", t: "Wide, cinematic layouts with room for motion and depth." },
  { k: "Tablet", v: "768 – 1024px", t: "Recomposed grids and touch-friendly controls." },
  { k: "Mobile", v: "360 – 767px", t: "Stacked, thumb-first layouts that stay fast." },
];

/** A screen that slowly scrolls through a full-page capture (pauses on hover; still for reduced motion). */
function Screen({ src, alt, speed, sizes }: { src: string; alt: string; speed: number; sizes: string }) {
  return (
    <div className="group/screen relative h-full w-full overflow-hidden bg-black">
      <Image src={src} alt={alt} width={1440} height={4000} sizes={sizes}
        className="screen-scroll h-auto w-full" style={{ animationDuration: `${speed}s` }} />
    </div>
  );
}

export default function Showcase() {
  const stage = useRef<HTMLDivElement>(null);

  // devices fly in from different depths and settle together, linked to scroll
  useEffect(() => {
    if (isReduced() || !stage.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: stage.current, start: "top 85%", end: "center 55%", scrub: 1 } });
      tl.fromTo("[data-dev=laptop]", { y: 120, rotateX: 28, scale: 0.86, autoAlpha: 0 }, { y: 0, rotateX: 0, scale: 1, autoAlpha: 1, ease: "power3.out" }, 0)
        .fromTo("[data-dev=tablet]", { x: -160, y: 80, rotateY: 35, autoAlpha: 0 }, { x: 0, y: 0, rotateY: 12, autoAlpha: 1, ease: "power3.out" }, 0.1)
        .fromTo("[data-dev=phone]", { x: 160, y: 120, rotateY: -35, autoAlpha: 0 }, { x: 0, y: 0, rotateY: -12, autoAlpha: 1, ease: "power3.out" }, 0.15);
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" data-scope="dark" aria-labelledby="showcase-title" className="relative overflow-hidden py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_50%_62%,rgba(227,168,71,.16),transparent_70%)]" />
      <div className="wrap relative">
        <div className="mx-auto max-w-2xl text-center">
          <span data-anim="fade" className="badge">Responsive by Design</span>
          <h2 id="showcase-title" data-anim="heading" className="h-section mt-4">One Experience. <span className="text-gold-grad">Every Screen.</span></h2>
          <p data-anim="fade" data-delay="0.15" className="mt-4 leading-relaxed text-[var(--ivory)]/75">Every site I build is designed for the laptop, the tablet and the phone, not just shrunk to fit. This portfolio, live on all three.</p>
        </div>

        <div ref={stage} className="relative mx-auto mt-14 w-full max-w-[1000px] [perspective:1600px] md:mt-20">
          {/* laptop */}
          <div data-dev="laptop" className="relative mx-auto w-[86%] md:w-[74%]" style={{ transformStyle: "preserve-3d" }}>
            <div className="rounded-t-[8px] border border-[#2c2a27] sm:rounded-t-[12px] lg:rounded-t-[18px] bg-[#0d0d0d] p-[1.6%] shadow-[0_0_0_1px_rgba(227,168,71,.18),0_30px_60px_-35px_rgba(0,0,0,.8)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] lg:rounded-[6px]"><Screen src={SCREENS.desktop} alt="This portfolio on a laptop" speed={38} sizes="(min-width: 1024px) 60vw, 86vw" /></div>
            </div>
            <div className="relative mx-auto h-[14px] w-[116%] -translate-x-[7%] rounded-b-[14px] bg-gradient-to-b from-[#3a3631] via-[#1c1a18] to-[#0b0b0b] shadow-[0_14px_24px_-14px_rgba(0,0,0,.8)] md:h-[18px]">
              <span className="absolute left-1/2 top-0 h-[5px] w-[14%] -translate-x-1/2 rounded-b-md bg-[#0b0b0b]" />
            </div>
          </div>
          {/* tablet */}
          <div data-dev="tablet" className="absolute bottom-[-6%] left-0 w-[30%] md:w-[24%]" style={{ transform: "rotateY(12deg)" }}>
            <div className="rounded-[10px] border-[4px] border-[#1c1b19] bg-[#1c1b19] shadow-[0_0_0_1px_rgba(227,168,71,.3),0_20px_40px_-25px_rgba(0,0,0,.8)] sm:rounded-[14px] sm:border-[6px] lg:rounded-[24px] lg:border-[9px]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] sm:rounded-[8px] lg:rounded-[14px]"><Screen src={SCREENS.tablet} alt="This portfolio on a tablet" speed={30} sizes="25vw" /></div>
            </div>
          </div>
          {/* phone */}
          <div data-dev="phone" className="absolute bottom-[-8%] right-[2%] w-[19%] md:w-[15%]" style={{ transform: "rotateY(-12deg)" }}>
            <div className="relative rounded-[12px] border-[3px] border-[#1c1b19] bg-[#1c1b19] shadow-[0_0_0_1px_rgba(227,168,71,.35),0_20px_40px_-25px_rgba(0,0,0,.8)] sm:rounded-[16px] sm:border-[4px] lg:rounded-[30px] lg:border-[7px]">
              <span aria-hidden className="absolute left-1/2 top-1 z-10 h-[3px] w-[30%] lg:top-1.5 lg:h-[5px] -translate-x-1/2 rounded-full bg-black" />
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[9px] sm:rounded-[12px] lg:rounded-[22px]"><Screen src={SCREENS.mobile} alt="This portfolio on a phone" speed={26} sizes="15vw" /></div>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid gap-4 md:mt-24 md:grid-cols-3">
          {POINTS.map((p, i) => (
            <li key={p.k} data-anim="card" data-delay={(0.1 * i).toFixed(2)} className="card card-hover p-6">
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[var(--gold-2)]">{p.k}</p>
              <p className="mt-2 text-xl font-extrabold tracking-tight">{p.v}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
