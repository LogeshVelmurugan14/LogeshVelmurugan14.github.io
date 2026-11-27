"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { media } from "@/data/site";
import { useReducedMotion } from "@/lib/motion";

/**
 * Hero character: plays the walk-in intro once (video-1), then crossfades into the seated loop (video-2).
 * The still image shows until a video is actually playing, and stays if video can't play (or with reduced motion).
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

  // contrast() crushes the generated video's near-black background to true black so its edges disappear
  const vid = "absolute inset-0 h-full w-full object-cover [filter:contrast(1.12)_brightness(0.96)] transition-opacity duration-700";
  return (
    <div className="feather relative mx-auto aspect-[9/16] h-[56svh] max-w-full sm:h-[min(80svh,760px)]">
      <Image src={media.hero} alt="Logesh Velmurugan, illustrated, sitting in an office chair beside his desk" fill priority sizes="(min-width: 1024px) 30vw, 70vw"
        className={`object-contain object-bottom transition-opacity duration-700 ${phase === "still" ? "opacity-100" : "opacity-0"}`} />
      {!reduced && (
        <>
          <video ref={intro} src={media.heroIntro} muted playsInline preload="auto" aria-hidden className={`${vid} ${phase === "intro" ? "opacity-100" : "opacity-0"}`} />
          <video ref={loop} src={media.heroLoop} muted loop playsInline preload="auto" aria-hidden className={`${vid} ${phase === "loop" ? "opacity-100" : "opacity-0"}`} />
        </>
      )}
    </div>
  );
}
