"use client";
import { experience } from "@/data/experience";
import { useExpIndex } from "@/lib/state";

export default function Experience() {
  const idx = useExpIndex();
  const m = experience[idx];
  return (
    // Tall wrapper = scroll distance for the walk. Inner block is sticky, so text stays while the character walks.
    <section id="experience" className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen items-start md:items-center px-6 pt-[38vh] md:pt-0">
        <div className="mx-auto w-full max-w-7xl">
          <div className="md:ml-auto md:w-[48%]">
            <p className="label mb-4">04 — Experience</p>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">THE <span className="text-gold">JOURNEY.</span></h2>
            <div className="panel mt-6 p-6 md:p-8 min-h-[11rem]" aria-live="polite">
              <p className="label !text-stone">{String(idx + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}</p>
              <h3 className="mt-2 text-2xl font-bold">{m.title}</h3>
              <p className="label mt-1 !text-softgold">{m.period}{m.current ? " · in progress" : ""}</p>
              <p className="mt-3 text-stone leading-relaxed">{m.note}</p>
            </div>
            <ol className="mt-5 flex gap-2" aria-label="Experience steps">
              {experience.map((e, i) => (
                <li key={e.id} className={`h-1 flex-1 rounded-full transition-colors ${i <= idx ? "bg-gold" : "bg-graphite"}`} aria-current={i === idx ? "step" : undefined}><span className="sr-only">{e.title}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
