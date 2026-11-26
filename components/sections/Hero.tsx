"use client";
import { useRef } from "react";
import { site } from "@/data/site";
import { scrollToId } from "@/lib/lenis";
import { useReveal } from "../useReveal";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, ready);
  const words = "BUILDING DIGITAL EXPERIENCES THAT MAKE AN IMPACT.".split(" ");
  return (
    <section id="intro" ref={ref} className="section !items-end md:!items-center pb-16 md:pb-0">
      <div className="mx-auto w-full max-w-7xl">
        <div className="md:w-[58%]">
          <p data-reveal className="label mb-5">Logesh Velmurugan · Developer · {site.location}</p>
          <h1 className="font-extrabold leading-[0.95] tracking-tight text-[clamp(2.1rem,6.2vw,5.4rem)]">
            {words.map((w, i) => (
              <span key={i} data-reveal className={`inline-block mr-[0.25em] ${["IMPACT.", "DIGITAL"].includes(w) ? "text-gold" : ""}`}>{w}</span>
            ))}
          </h1>
          <p data-reveal className="mt-6 max-w-xl text-stone text-base md:text-lg leading-relaxed">
            I&apos;m Logesh Velmurugan — a developer passionate about building modern websites, interactive applications, and meaningful digital experiences.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-gold" onClick={() => scrollToId("projects")}>Explore My Work</button>
            <button className="btn btn-ghost" onClick={() => scrollToId("contact")}>Let&apos;s Connect</button>
            <a className="btn btn-ghost" href={site.resume} download>Download Resume</a>
          </div>
        </div>
        <p data-reveal className="label !text-stone mt-10 hidden md:block">Scroll ↓ the character follows</p>
      </div>
    </section>
  );
}
