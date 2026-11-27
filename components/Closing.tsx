"use client";
import Image from "next/image";
import { media, site } from "@/data/site";
import { ArrowRight } from "./Icons";
import { GoldStreaks } from "./Decor";
import { openContact } from "./ContactModal";

/** Closing call to action with the full-body character. If media.ctaVideo is set, it plays in place of the still. */
export default function Closing() {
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
            <span data-anim="pop" data-delay="0.25"><button type="button" onClick={openContact} className="btn btn-gold">Let&apos;s Connect <ArrowRight /></button></span>
            <span data-anim="pop" data-delay="0.35"><a href={site.resume} download className="btn btn-line">Download Résumé</a></span>
          </div>
        </div>
        <div className="relative mx-auto h-[70svh] max-h-[720px] w-full">
          <div data-anim="image" className="absolute inset-0">
            {media.ctaVideo
              ? <video src={media.ctaVideo} muted loop playsInline autoPlay aria-hidden className="feather absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 [filter:contrast(1.22)_brightness(0.93)]" />
              : <Image src={media.standing} alt="Logesh Velmurugan, illustrated, standing with hands in pockets" width={941} height={1672} sizes="(min-width: 1024px) 30vw, 70vw" className="feather absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2" />}
          </div>
          {/* glowing floor ring (drawn as light on top, so the video never hides it) */}
          <div aria-hidden className="pointer-events-none absolute bottom-[3%] left-1/2 h-[10%] w-[70%] -translate-x-1/2 rounded-[50%] border-2 border-[rgba(245,199,107,.75)] bg-[radial-gradient(closest-side,rgba(227,168,71,.28),transparent)] shadow-[0_0_18px_rgba(227,168,71,.55),inset_0_0_14px_rgba(227,168,71,.35)] mix-blend-screen" />
        </div>
      </div>
    </section>
  );
}
