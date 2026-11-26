"use client";
import { useState } from "react";
import { scrollToId } from "@/lib/lenis";
import { SCENE_IDS, useScene } from "@/lib/state";
import { setReducedMotion, useReducedMotion } from "@/lib/motion";

const LABELS = ["Intro", "About", "Skills", "Projects", "Experience", "Contact"];

export default function Nav() {
  const scene = useScene();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const go = (id: string) => { setOpen(false); scrollToId(id); };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button onClick={() => go("intro")} className="text-xl font-extrabold tracking-tight" aria-label="Back to top">
          L<span className="text-gold">V</span>
        </button>
        <ul className="hidden md:flex items-center gap-7">
          {SCENE_IDS.slice(1).map((id, i) => (
            <li key={id}>
              <button onClick={() => go(id)} aria-current={scene === i + 1 ? "true" : undefined}
                className={`label !tracking-[0.14em] transition-colors ${scene === i + 1 ? "!text-softgold" : "!text-stone hover:!text-ivory"}`}>
                {LABELS[i + 1]}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => setReducedMotion(!reduced)} aria-pressed={reduced}
              className="label !text-stone hover:!text-ivory border border-stone/30 rounded-full px-3 py-1">
              Motion: {reduced ? "Off" : "On"}
            </button>
          </li>
        </ul>
        <button className="md:hidden label !text-ivory" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="md:hidden panel mx-4 p-4 space-y-3">
          {SCENE_IDS.slice(1).map((id, i) => (
            <li key={id}><button className="w-full text-left py-1" onClick={() => go(id)}>{LABELS[i + 1]}</button></li>
          ))}
          <li><button className="label !text-stone" onClick={() => setReducedMotion(!reduced)}>Motion: {reduced ? "Off" : "On"}</button></li>
        </ul>
      )}
    </header>
  );
}
