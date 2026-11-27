"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { media } from "@/data/site";
import { useReducedMotion } from "@/lib/motion";
import { introDone } from "@/lib/intro";

/**
 * Full-height hero character. Plays the walk-in intro once, then the seated loop.
 * Media is not blended (so nothing shows through the character); the video background is crushed to
 * true black with contrast() and the edges are feathered, so it sits seamlessly on the black hero.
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
    let live = true;
    introDone.then(() => { if (live) i.play().then(() => setPhase("intro")).catch(toLoop); });
    i.addEventListener("ended", toLoop);
    i.addEventListener("error", toLoop);
    return () => { live = false; i.removeEventListener("ended", toLoop); i.removeEventListener("error", toLoop); };
  }, [reduced]);

  // the character turns slightly toward the cursor (desktop pointers only), giving the flat video real depth
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (reduced || !el || !window.matchMedia("(pointer: fine)").matches) return;
    gsap.set(el, { transformPerspective: 1200 });
    const rotY = gsap.quickTo(el, "rotationY", { duration: 0.9, ease: "power3.out" });
    const rotX = gsap.quickTo(el, "rotationX", { duration: 0.9, ease: "power3.out" });
    const x = gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" });
    const on = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      rotY(nx * 9); rotX(-ny * 5); x(nx * 18);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduced]);

  // each piece of media sits in a box of its own shape (bottom-centred) so the feathered edge follows its real edge
  const base = "feather absolute bottom-0 left-1/2 h-full max-w-none -translate-x-1/2 object-cover transition-opacity duration-700";
  // contrast() crushes the generated video's near-black background to true black so it sits seamlessly on the page
  const vid = `${base} aspect-[9/16] w-auto [filter:contrast(1.22)_brightness(0.93)]`;
  return (
    <div ref={stage} className="relative mx-auto h-[62svh] w-full will-change-transform sm:h-[75svh] lg:h-full lg:min-h-[640px]">
      <Image src={media.hero} alt="Logesh Velmurugan, illustrated, sitting in an office chair beside his desk" width={1199} height={1312} priority sizes="(min-width: 1024px) 40vw, 90vw"
        className={`${base} w-auto ${phase === "still" ? "opacity-100" : "opacity-0"}`} />
      {!reduced && (
        <>
          <video ref={intro} src={media.heroIntro} muted playsInline preload="auto" aria-hidden className={`${vid} ${phase === "intro" ? "opacity-100" : "opacity-0"}`} />
          <video ref={loop} src={media.heroLoop} muted loop playsInline preload="auto" aria-hidden className={`${vid} ${phase === "loop" ? "opacity-100" : "opacity-0"}`} />
        </>
      )}
      {/* soft light pool on the floor, in front of the chair base (never behind the character) */}
      <div aria-hidden className="pointer-events-none absolute bottom-[7%] left-1/2 h-[10%] w-[60%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(227,168,71,.35),transparent)] mix-blend-screen" />
    </div>
  );
}
