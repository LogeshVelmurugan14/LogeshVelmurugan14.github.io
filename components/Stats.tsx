"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";
import { StatIcon } from "./Icons";
import { Tilt } from "./Decor";

/**
 * Four stat cards in their own band, just below the hero. Numbers count up as the band comes into view.
 * Desktop: a 4-column grid. Below lg: a swipeable, snapping slider of equal-height cards with dots,
 * which advances on its own until the visitor touches it.
 */
export default function Stats() {
  const track = useRef<HTMLDListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;
  const [slider, setSlider] = useState(false);

  // which card is in view (for the dots)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setSlider(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const onScroll = () => {
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.scrollLeft + el.clientWidth * 0.3;
      let i = 0;
      items.forEach((it, k) => { if (it.offsetLeft - el.offsetLeft <= left) i = k; });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) i = items.length - 1;
      setActive(i);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); mq.removeEventListener("change", sync); };
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    const it = el?.children[i] as HTMLElement | undefined;
    if (el && it) el.scrollTo({ left: it.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };

  // gentle autoplay on small screens; stops for good once the visitor interacts
  useEffect(() => {
    const el = track.current;
    if (!slider || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false, visible = false;
    const stop = () => { stopped = true; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.6 });
    io.observe(el);
    el.addEventListener("pointerdown", stop, { once: true });
    el.addEventListener("wheel", stop, { once: true, passive: true });
    const t = window.setInterval(() => {
      if (stopped || !visible) return;
      goTo((activeRef.current + 1) % stats.length);
    }, 3200);
    return () => { clearInterval(t); io.disconnect(); el.removeEventListener("pointerdown", stop); el.removeEventListener("wheel", stop); };
  }, [slider]);

  return (
    <section aria-label="At a glance" className="relative py-8 md:py-10">
      <div className="wrap">
        <dl ref={track}
          className="-mx-[5vw] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[5vw] px-[5vw] pb-2 [scrollbar-width:none] md:-mx-[7.5vw] md:scroll-px-[7.5vw] md:px-[7.5vw] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden">
          {stats.map((s, i) => (
            <div key={s.label} data-anim="card" data-delay={(0.1 * i).toFixed(2)}
              className="w-[72%] shrink-0 snap-start sm:w-[46%] md:w-[42%] lg:w-auto">
              <Tilt max={8} className="h-full">
                <div className="card card-hover group flex h-full flex-col items-start gap-4 overflow-hidden p-5 md:flex-row md:items-center md:p-6">
                  <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)] transition-transform duration-700 group-hover:scale-150" />
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--glow)]">
                    <StatIcon name={s.icon} />
                  </span>
                  <div className="relative flex flex-col-reverse">
                    <dt className="mt-1 text-[0.82rem] text-[var(--muted)]">{s.label}</dt>
                    <dd className="text-[clamp(1.4rem,2.2vw,2rem)] font-extrabold leading-none tracking-[-0.03em]">
                      {"text" in s ? s.text : <span data-anim="count" data-to={s.value} data-decimals={s.decimals} data-suffix={s.suffix} data-delay={(0.2 + 0.1 * i).toFixed(2)}>{s.value}{s.suffix}</span>}
                    </dd>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </dl>
        {/* dots (slider only) */}
        <div className="mt-4 flex justify-center gap-2 lg:hidden">
          {stats.map((s, i) => (
            <button key={s.label} type="button" onClick={() => goTo(i)} aria-label={`Show ${s.label}`} aria-current={active === i || undefined}
              className={`h-2 rounded-full transition-all duration-500 ${active === i ? "w-6 bg-[var(--gold)]" : "w-2 bg-[var(--border-strong)]"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
