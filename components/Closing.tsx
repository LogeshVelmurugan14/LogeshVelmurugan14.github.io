"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { media, site } from "@/data/site";
import { ArrowRight } from "./Icons";
import { GoldStreaks } from "./Decor";
import { openContact } from "./ContactModal";

// one glowing floor ring, drawn twice: the back half sits behind the character, the front half in front of him
const ring = "pointer-events-none absolute bottom-[2%] left-1/2 h-[10%] w-[86%] max-w-[420px] sm:w-[62%] -translate-x-1/2 rounded-[50%] border-2 border-[rgba(245,199,107,.8)] shadow-[0_0_18px_rgba(227,168,71,.55),inset_0_0_14px_rgba(227,168,71,.35)] mix-blend-screen";

/**
 * Closing call to action with the full-body character standing inside a glowing floor ring.
 * The video plays when the section scrolls into view, and the wave replays when "Let's Connect" is hovered.
 */
export default function Closing() {
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = vid.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const wave = () => {
    const v = vid.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (v.currentTime > 1.5) { v.currentTime = 0; v.play().catch(() => {}); }
  };

  return (
    <section data-scope="dark" aria-labelledby="closing-title" className="relative overflow-hidden pt-10 md:pt-16">
      <GoldStreaks variant={2} className="inset-x-0 top-[10%] h-[70%] w-full opacity-60" />
      <div className="wrap relative grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="pb-10 lg:pb-24">
          <span data-anim="fade" className="badge">Let&apos;s Work Together</span>
          <h2 id="closing-title" data-anim="heading" className="mt-5 font-extrabold leading-[1.05] tracking-[-0.035em] text-[clamp(2.2rem,4.4vw,4.2rem)]">
            Have an idea? Let&apos;s build something <span className="text-gold-grad">amazing together.</span>
          </h2>
          <p data-anim="fade" data-delay="0.15" className="mt-5 max-w-lg leading-relaxed text-[var(--ivory)]/75">Websites, Shopify stores, web applications: tell me what you&apos;re planning and I&apos;ll help you take it live.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <span data-anim="pop" data-delay="0.25"><button type="button" onClick={openContact} onPointerEnter={wave} onFocus={wave} className="btn btn-gold">Let&apos;s Connect <ArrowRight /></button></span>
            <span data-anim="pop" data-delay="0.35"><a href={site.resume} download className="btn btn-line">Download Résumé</a></span>
          </div>
        </div>
        <div data-anim="image" className="relative mx-auto h-[70svh] max-h-[720px] w-full">
          {/* back half of the ring + the lit floor inside it */}
          <div aria-hidden className={`${ring} bg-[radial-gradient(closest-side,rgba(227,168,71,.3),transparent)]`} />
          {/* character: his legs fade out right at the ring's centre line, so he stands inside it */}
          <div className="absolute inset-x-0 bottom-[4.5%] top-[2%]">
            {media.ctaVideo
              ? <video ref={vid} src={media.ctaVideo} muted loop playsInline preload="metadata" aria-hidden className="feather-floor absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 [filter:contrast(1.22)_brightness(0.93)]" />
              : <Image src={media.standing} alt="Logesh Velmurugan, illustrated, standing with hands in pockets" width={941} height={1672} sizes="(min-width: 1024px) 30vw, 70vw" className="feather-floor absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2" />}
          </div>
          {/* back half again, over the video (whose black background would hide it), cut away where his legs stand */}
          <div aria-hidden className={`${ring} [clip-path:inset(-10%_-10%_50%_-10%)] [mask-image:linear-gradient(90deg,#000_30%,transparent_37%,transparent_63%,#000_70%)]`} />
          {/* front half of the ring, drawn over his legs */}
          <div aria-hidden className={`${ring} [clip-path:inset(50%_-10%_-50%_-10%)]`} />
          {/* light spilling up from the floor where he stands */}
          <div aria-hidden className="pointer-events-none absolute bottom-[3%] left-1/2 h-[9%] w-[30%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(247,213,139,.35),transparent)] mix-blend-screen" />
        </div>
      </div>
    </section>
  );
}
