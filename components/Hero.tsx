"use client";
import { scrollToId } from "@/lib/lenis";
import { ArrowRight } from "./Icons";
import { GoldStreaks } from "./Decor";
import HeroStage from "./HeroStage";
import { openContact } from "./ContactModal";

export default function Hero() {
  return (
    <section id="home" data-scope="dark" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(40%_50%_at_20%_45%,rgb(var(--a)/.08),transparent_70%)] lg:block" />
      <GoldStreaks variant={0} className="bottom-0 left-0 h-[45%] w-[60%] opacity-50" />

      <div className="wrap relative grid items-center gap-2 lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-[1fr_1.05fr]">
        <div className="relative z-10 order-2 pb-12 lg:order-1 lg:pb-0">
          <span className="badge" data-anim="fade" data-delay="0.35">Full Stack Developer</span>
          <h1 id="hero-title" data-anim="heading" data-delay="0.45" className="mt-5 font-extrabold leading-[1.06] tracking-[-0.035em] text-[clamp(2.3rem,4.3vw,4.3rem)]">
            I Create Digital Experiences That <span className="text-gold-grad">Feel Alive.</span>
          </h1>
          <p data-anim="fade" data-delay="0.9" className="mt-6 max-w-[31rem] text-[1.05rem] leading-relaxed text-[var(--ivory)]/80">
            I&apos;m Logesh Velmurugan — a passionate developer building modern websites, web applications and meaningful digital experiences.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <span data-anim="pop" data-delay="1.05"><button type="button" onClick={() => scrollToId("showcase")} className="btn btn-gold">Explore My Work <ArrowRight /></button></span>
            <span data-anim="pop" data-delay="1.15"><button type="button" onClick={openContact} className="btn btn-line">Let&apos;s Connect</button></span>
          </div>
        </div>

        <div className="relative order-1 lg:order-2 lg:self-stretch" data-anim="image" data-delay="0.3">
          <HeroStage />
        </div>
      </div>
    </section>
  );
}
