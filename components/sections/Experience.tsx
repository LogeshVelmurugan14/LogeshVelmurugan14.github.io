"use client";
import { experience } from "@/data/experience";
import { useExpIndex } from "@/lib/state";

export default function Experience() {
  const idx = useExpIndex();
  const m = experience[idx];
  return (
    // Tall wrapper = scroll distance for the walk. Inner block is sticky, so text stays while the character walks.
    <section id="experience" className="relative h-[340vh]">
      <div className="sticky top-0 flex h-[100svh] items-start md:items-center pt-[50svh] md:pt-0">
        <div className="shell">
          <div className="md:ml-auto md:w-[50%] lg:w-[44%]">
            <p className="chapter label mb-5 md:mb-6">04 — Journey</p>
            <h2 className="h2 hidden md:block">The<br /><span className="text-gold">journey.</span></h2>

            <div className="plate mt-2 md:mt-8 p-6 md:p-8" aria-live="polite">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-extrabold tracking-[-0.05em] text-5xl md:text-6xl leading-none tabular-nums">{m.year}</p>
                <p className="label-muted">{String(idx + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}</p>
              </div>
              <h3 className="mt-5 text-xl md:text-2xl font-extrabold tracking-tight">{m.title}</h3>
              <p className="mt-1 text-sm text-ivory/80">{m.org}</p>
              <p className="label mt-3 !tracking-[0.14em]">{m.period}{m.current ? " · in progress" : ""}</p>
              <p className="mt-4 text-stone leading-relaxed">{m.note}</p>
            </div>

            <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Journey steps">
              {experience.map((e, i) => (
                <li key={e.id} aria-current={i === idx ? "step" : undefined}>
                  <span className={`block h-[2px] rounded-full transition-colors duration-500 ${i <= idx ? "bg-gold" : "bg-ivory/15"}`} />
                  <span className={`mt-2 block font-mono text-[0.62rem] transition-colors ${i === idx ? "text-softgold" : "text-stone/60"}`}>{e.year}</span>
                  <span className="sr-only">{e.title}, {e.org}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
