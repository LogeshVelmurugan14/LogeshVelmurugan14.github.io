"use client";
import { stats } from "@/data/site";
import { StatIcon } from "./Icons";
import { Tilt } from "./Decor";

/** Four stat cards in their own band, just below the hero. Numbers count up as the band comes into view. */
export default function Stats() {
  return (
    <section aria-label="At a glance" className="relative py-8 md:py-10">
      <div className="wrap">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {stats.map((s, i) => (
            <div key={s.label} data-anim="card" data-delay={(0.1 * i).toFixed(2)}>
              <Tilt max={8}>
                <div className="card card-hover group flex h-full flex-col items-start gap-4 overflow-hidden p-5 md:flex-row md:items-center md:p-6">
                  <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(227,168,71,.25),transparent_70%)] transition-transform duration-700 group-hover:scale-150" />
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[rgba(227,168,71,.35)] bg-[rgba(227,168,71,.08)] shadow-[0_0_24px_-6px_rgba(227,168,71,.6)]">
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
      </div>
    </section>
  );
}
