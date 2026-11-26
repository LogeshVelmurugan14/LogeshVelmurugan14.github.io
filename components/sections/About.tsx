"use client";
import { useRef } from "react";
import Image from "next/image";
import { languages, services, site } from "@/data/site";
import { useReveal } from "../useReveal";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="about" ref={ref} className="section">
      <div className="shell">
        <div className="md:ml-auto md:w-[54%] lg:w-[48%]">
          <p data-reveal className="chapter label mb-6">01 — About</p>
          <h2 data-reveal className="h2">Behind<br />the <span className="text-gold">code.</span></h2>

          <div data-reveal className="plate mt-8 p-6 md:p-8">
            <div className="flex items-start gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-gold/40 bg-ivory md:hidden">
                <Image src={site.portrait} alt="Portrait of Logesh Velmurugan" fill sizes="80px" className="object-cover object-top" />
              </div>
              <div className="space-y-4 lede !text-[0.98rem]">
                <p>
                  I&apos;m a web developer based in <span className="text-ivory">Coimbatore</span>. I build websites and web applications end to end — the interface people see and the backend that keeps it running.
                </p>
                <p>
                  At <span className="text-ivory">Weone Digital</span> I worked with the UI/UX team and took 7+ client websites live. I hold a B.Com and an <span className="text-ivory">MCA</span>, and I&apos;m now completing a Java Full Stack certification at ExcelR.
                </p>
              </div>
            </div>

            <div className="rule my-6" />
            <p className="label-muted mb-4">What I do</p>
            <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="font-mono text-[0.7rem] text-gold pt-1">0{i + 1}</span>
                  <div>
                    <p className="font-bold text-[0.95rem]">{s.title}</p>
                    <p className="text-sm text-stone leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="rule my-6" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-stone"><span className="label-muted mr-2">Speaks</span>{languages.join(" · ")}</p>
              <a className="btn btn-ghost !py-2.5 !px-4 !text-[0.8rem]" href={site.resume} download>Download résumé <span className="arrow">↓</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
