"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { media } from "@/data/site";
import { useReducedMotion } from "@/lib/motion";

/**
 * Full-height hero character. Plays the walk-in intro once, then the seated loop.
 * The arc and glow sit inside the same layer and the media uses `lighten` blending,
 * so the video's dark background never hides them: no visible box, just the character.
 * The still image shows until a video is actually playing (and stays if video can't play).
 */
export default function HeroStage() {
  const reduced = useReducedMotion();
  const intro = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"still" | "intro" | "loop">("still");

  useEffect(() => {
    if (reduced) return;
    const i = intro.current, l = loop.current;
    if (!i || !l) return;
    const toLoop = () => { l.play().then(() => setPhase("loop")).catch(() => setPhase("still")); };
    i.play().then(() => setPhase("intro")).catch(toLoop);
    i.addEventListener("ended", toLoop);
    i.addEventListener("error", toLoop);
    return () => { i.removeEventListener("ended", toLoop); i.removeEventListener("error", toLoop); };
  }, [reduced]);

  // each piece of media sits in a box of its own shape (bottom-centred) so the feathered edge follows its real edge
  const base = "blend feather absolute bottom-0 left-1/2 h-full max-w-none -translate-x-1/2 object-cover transition-opacity duration-700";
  const vid = `${base} aspect-[9/16] w-auto [filter:contrast(1.15)_brightness(0.95)]`;
  return (
    <div className="relative mx-auto h-[62svh] w-full sm:h-[75svh] lg:h-full lg:min-h-[640px]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(38%_45%_at_50%_55%,rgba(227,168,71,.28),transparent_70%)]" />
      <svg aria-hidden data-anim="draw" data-delay="0.6" viewBox="0 0 500 500" fill="none" className="absolute left-1/2 top-1/2 h-[88%] -translate-x-1/2 -translate-y-1/2">
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7D58B" /><stop offset=".6" stopColor="#E3A847" stopOpacity=".6" /><stop offset="1" stopColor="#E3A847" stopOpacity="0" /></linearGradient>
          <filter id="arcglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <path d="M90 420 A 200 200 0 1 1 430 380" stroke="url(#arc)" strokeWidth="3" filter="url(#arcglow)" strokeLinecap="round" />
      </svg>
      <Image src={media.hero} alt="Logesh Velmurugan, illustrated, sitting in an office chair beside his desk" width={1199} height={1312} priority sizes="(min-width: 1024px) 40vw, 90vw"
        className={`${base} w-auto ${phase === "still" ? "opacity-100" : "opacity-0"}`} />
      {!reduced && (
        <>
          <video ref={intro} src={media.heroIntro} muted playsInline preload="auto" aria-hidden className={`${vid} ${phase === "intro" ? "opacity-100" : "opacity-0"}`} />
          <video ref={loop} src={media.heroLoop} muted loop playsInline preload="auto" aria-hidden className={`${vid} ${phase === "loop" ? "opacity-100" : "opacity-0"}`} />
        </>
      )}
    </div>
  );
}
