"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/motion";
import { sceneState } from "@/lib/state";

const SEEN = "lv-intro-seen";

export default function Loader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  const finish = (remember: boolean) => {
    if (finished.current) return;
    finished.current = true;
    if (remember) { try { window.sessionStorage.setItem(SEEN, "1"); } catch { /* ignore */ } }
    const el = root.current;
    if (el && !reduced) {
      gsap.to(el, { opacity: 0, duration: 0.6, ease: "power2.inOut", onComplete: () => { setVisible(false); onDone(); } });
    } else { setVisible(false); onDone(); }
  };

  useEffect(() => {
    let seen = false;
    try { seen = window.sessionStorage.getItem(SEEN) === "1"; } catch { /* ignore */ }
    if (reduced || seen) { finished.current = true; setVisible(false); onDone(); return; }

    // Real-ish progress: advances over a minimum time, and completes once the 3D scene reports ready (4.5s hard cap).
    const start = performance.now();
    let raf = 0;
    const loop = () => {
      const elapsed = performance.now() - start;
      const timePct = Math.min(1, elapsed / 1600);
      const cap = sceneState.ready || elapsed > 4500 ? 1 : 0.9;
      const p = Math.min(timePct, cap);
      setPct(Math.round(p * 100));
      if (p >= 1) finish(true); else raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (!visible) return null;
  return (
    <div ref={root} role="status" aria-label="Loading portfolio" className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center">
      <div className="text-6xl font-extrabold tracking-tight text-ivory">L<span className="text-gold">V</span></div>
      <div className="mt-6 h-px w-48 bg-graphite overflow-hidden"><div className="h-full bg-gold" style={{ width: `${pct}%` }} /></div>
      <p className="label mt-3 !text-stone">{pct}%</p>
      <button onClick={() => finish(true)} className="mt-10 text-sm text-stone underline underline-offset-4 hover:text-softgold">
        Skip intro
      </button>
    </div>
  );
}
