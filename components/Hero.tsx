"use client";
import { media, stats } from "@/data/site";
import { scrollToId } from "@/lib/lenis";
import { ArrowRight, StatIcon } from "./Icons";
import { GoldStreaks } from "./Decor";
import HeroStage from "./HeroStage";
import { openContact } from "./ContactModal";

export function StatRow({ className = "", baseDelay = 0 }: { className?: string; baseDelay?: number }) {
  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-5 ${className}`}>
      {stats.map((s, i) => (
        <div key={s.label} className="flex items-center gap-3" data-anim="fade" data-delay={(baseDelay + i * 0.1).toFixed(2)}>
          <StatIcon name={s.icon} className="shrink-0 drop-shadow-[0_0_10px_rgba(227,168,71,.5)]" />
          <div className="leading-tight">
            <dd className="text-[1.15rem] font-bold">
              {"text" in s ? s.text : <span data-anim="count" data-to={s.value} data-decimals={s.decimals} data-suffix={s.suffix} data-delay={(baseDelay + i * 0.1).toFixed(2)}>{s.value}{s.suffix}</span>}
            </dd>
            <dt className="text-[0.74rem] text-[var(--muted)]">{s.label}</dt>
          </div>
        </div>
      ))}
    </dl>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      {/* warm light + streaks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_72%_45%,rgba(227,168,71,.16),transparent_70%)]" />
      <GoldStreaks variant={0} className="bottom-0 right-0 h-[70%] w-[75%] opacity-80" />

      <div className="wrap relative grid items-center gap-6 lg:min-h-[min(calc(100svh-72px),820px)] lg:grid-cols-[1fr_1fr]">
        <div className="relative z-10 order-2 pb-14 lg:order-1 lg:pb-0">
          <span className="badge" data-anim="fade" data-delay="0.35">Full Stack Developer</span>
          <h1 id="hero-title" data-anim="heading" data-delay="0.45" className="mt-5 font-extrabold leading-[1.06] tracking-[-0.035em] text-[clamp(2.3rem,4.3vw,4.1rem)]">
            I Create Digital Experiences That <span className="text-gold-grad">Feel Alive.</span>
          </h1>
          <p data-anim="fade" data-delay="0.9" className="mt-6 max-w-[30rem] text-[1.02rem] leading-relaxed text-[var(--ivory)]/80">
            I&apos;m Logesh Velmurugan — a passionate developer building modern websites, web applications and meaningful digital experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <span data-anim="pop" data-delay="1.05"><button type="button" onClick={() => scrollToId("projects")} className="btn btn-gold">Explore My Work <ArrowRight /></button></span>
            <span data-anim="pop" data-delay="1.15"><button type="button" onClick={openContact} className="btn btn-line">Let&apos;s Connect</button></span>
          </div>
          <StatRow className="mt-12" baseDelay={1.3} />
        </div>

        <div className="relative order-1 lg:order-2 lg:self-end">
          {/* glowing arc behind the character */}
          <svg aria-hidden data-anim="draw" data-delay="0.6" viewBox="0 0 500 500" className="pointer-events-none absolute left-1/2 top-[6%] w-[92%] -translate-x-1/2" fill="none">
            <defs>
              <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7D58B" /><stop offset=".6" stopColor="#E3A847" stopOpacity=".6" /><stop offset="1" stopColor="#E3A847" stopOpacity="0" /></linearGradient>
              <filter id="arcglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <path d="M90 420 A 200 200 0 1 1 430 380" stroke="url(#arc)" strokeWidth="3" filter="url(#arcglow)" strokeLinecap="round" />
          </svg>
          <div data-anim="image" data-delay="0.3" className="relative">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
