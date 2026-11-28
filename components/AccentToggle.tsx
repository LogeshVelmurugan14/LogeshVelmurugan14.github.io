"use client";
import { useEffect, useState } from "react";

type Accent = "gold" | "purple";
const KEY = "lv-accent";
const OPTIONS: { id: Accent; label: string; swatch: string }[] = [
  { id: "gold", label: "Gold accent", swatch: "radial-gradient(circle at 35% 30%, #FBE3A8, #E3A847 55%, #B47A22)" },
  { id: "purple", label: "Purple accent", swatch: "radial-gradient(circle at 35% 30%, #E9D5FF, #A855F7 55%, #6B21A8)" },
];

/**
 * Accent switch pinned to the right edge, vertically centred: a slim pill with a sliding ring that
 * marks the active colour. The choice is applied before paint by the boot script in app/layout.tsx.
 */
export default function AccentToggle() {
  const [accent, setAccent] = useState<Accent>("gold");
  useEffect(() => { setAccent(document.documentElement.dataset.accent === "purple" ? "purple" : "gold"); }, []);

  const pick = (a: Accent) => {
    const d = document.documentElement;
    if (a === "purple") d.dataset.accent = "purple"; else delete d.dataset.accent;
    try { localStorage.setItem(KEY, a); } catch { /* storage blocked */ }
    setAccent(a);
  };

  const idx = OPTIONS.findIndex((o) => o.id === accent);
  return (
    <div role="radiogroup" aria-label="Accent colour"
      className="fixed right-3 top-1/2 z-[60] flex -translate-y-1/2 flex-col gap-2 rounded-full border border-[var(--border)] bg-[var(--header-bg)] p-1.5 backdrop-blur-xl md:right-5">
      {/* sliding ring behind the active swatch */}
      <span aria-hidden className="absolute left-1.5 top-1.5 h-7 w-7 rounded-full ring-2 ring-[var(--gold)] ring-offset-2 ring-offset-[var(--bg)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{ transform: `translateY(${idx * 2.25}rem)` }} />
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={accent === o.id} aria-label={o.label} title={o.label} onClick={() => pick(o.id)}
          className="relative h-7 w-7 rounded-full transition-transform duration-300 hover:scale-110" style={{ background: o.swatch }} />
      ))}
    </div>
  );
}
