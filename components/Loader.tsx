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
      gsap.to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut", onComplete: () => { setVisible(false); } });
      window.setTimeout(onDone, 350);
    } else { setVisible(false); onDone(); }
  };

  useEffect(() => {
    let seen = false;
    try { seen = window.sessionStorage.getItem(SEEN) === "1"; } catch { /* ignore */ }
    // Even on repeat visits wait (briefly) for the 3D assets, so the intro walk isn't missed.
    const minTime = reduced ? 0 : seen ? 300 : 1500;
    const start = performance.now();
    let raf = 0;
    const loop = () => {
      const elapsed = performance.now() - start;
      const timePct = minTime ? Math.min(1, elapsed / minTime) : 1;
      // completes once the 3D scene reports its assets loaded (6s hard cap, e.g. slow networks / no WebGL)
      const cap = sceneState.ready || elapsed > 6000 ? 1 : 0.92;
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
    <div ref={root} role="status" aria-label="Loading portfolio" className="fixed inset-0 z-[100] bg-ink flex flex-col justify-between">
      <div className="shell flex items-center justify-between pt-6">
        <span className="label-muted">Logesh Velmurugan</span>
        <span className="label-muted hidden sm:block">Portfolio — {new Date().getFullYear()}</span>
      </div>
      <div className="shell">
        <p className="label mb-4">Preparing the studio</p>
        <div className="flex items-end justify-between gap-6">
          <p className="font-extrabold tracking-[-0.05em] leading-[0.85] text-[clamp(5rem,18vw,15rem)] tabular-nums">
            {String(pct).padStart(2, "0")}<span className="text-gold">%</span>
          </p>
          <button onClick={() => finish(true)} className="mb-4 label-muted link-u hover:!text-ivory">Skip intro</button>
        </div>
        <div className="mt-4 mb-10 h-px w-full bg-ivory/10"><div className="h-full bg-gold transition-[width] duration-200" style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
}
