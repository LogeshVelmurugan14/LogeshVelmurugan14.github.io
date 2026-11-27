"use client";
import Image from "next/image";
import { useState } from "react";
import { education, media } from "@/data/site";
import { ArrowRight } from "./Icons";
import { Orbit } from "./Decor";

export default function Education() {
  const [details, setDetails] = useState(false);
  return (
    <section id="education" aria-labelledby="edu-title" className="relative overflow-hidden py-12 md:py-16">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr_0.95fr] lg:gap-8">
        <div>
          <span data-anim="fade" className="badge">Education</span>
          <h2 id="edu-title" data-anim="heading" className="h-section mt-4">My <span className="text-gold-grad">Academic Journey.</span></h2>
          <p data-anim="fade" data-delay="0.15" className="mt-4 max-w-sm leading-relaxed text-[var(--ivory)]/75">Building a strong foundation for a successful career.</p>
          <div data-anim="fade" data-delay="0.25" className="mt-7">
            <button type="button" onClick={() => setDetails(!details)} aria-expanded={details} className="btn btn-line !min-h-[2.6rem] !text-[0.82rem]">{details ? "Hide Details" : "View Details"} <ArrowRight /></button>
          </div>
        </div>

        <div data-anim="card" className="card px-7 py-7">
          <ol className="relative space-y-7 pl-9">
            <span aria-hidden data-anim="line" className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-[#F5C76B] via-[#E3A847] to-[#E3A847]/20" />
            {education.map((e, i) => (
              <li key={e.title} className="relative" data-anim="fade" data-delay={(0.2 + i * 0.15).toFixed(2)}>
                <span aria-hidden data-anim="pop" data-delay={(0.3 + i * 0.15).toFixed(2)} className="absolute -left-9 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-[rgba(227,168,71,.25)] shadow-[0_0_14px_rgba(227,168,71,.8)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-2)]" />
                </span>
                <p className="font-semibold">{e.title}</p>
                {details && <p className="mt-1 text-sm text-[var(--muted)]">{e.detail}</p>}
              </li>
            ))}
          </ol>
        </div>

        <div className="relative mx-auto w-[min(100%,420px)]">
          <Orbit className="bottom-[2%] left-1/2 w-[115%] -translate-x-1/2" />
          <div data-anim="image" data-parallax="-30" className="float relative">
            <Image src={media.books} alt="Stacked books with a graduation cap" width={1312} height={1199} sizes="(min-width: 1024px) 26vw, 70vw" className="feather h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
