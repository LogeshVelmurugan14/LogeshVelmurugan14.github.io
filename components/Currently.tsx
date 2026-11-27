"use client";
import { currently } from "@/data/site";

/** Slow gold marquee of what Logesh is doing right now. Pauses on hover; static row for reduced motion. */
export default function Currently() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {currently.map((c) => (
        <li key={c.k} className="flex items-center gap-3 whitespace-nowrap text-[0.95rem]">
          <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
          <span className="font-semibold uppercase tracking-[0.18em] text-[0.72rem] text-[var(--gold-2)]">{c.k}</span>
          <span className="text-[var(--ivory)]/85">{c.v}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What I'm doing right now" className="py-4">
      <div data-anim="fade" className="group relative overflow-hidden border-y border-[var(--border)] py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row(false)}{row(true)}
        </div>
      </div>
    </section>
  );
}
