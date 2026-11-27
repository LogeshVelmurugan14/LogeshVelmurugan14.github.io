"use client";
import { useState } from "react";
import { media, site } from "@/data/site";
import { ArrowRight } from "./Icons";
import { GoldStreaks, Tilt } from "./Decor";
import Image from "next/image";
import { StatRow } from "./Hero";

export default function About() {
  const [more, setMore] = useState(false);
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-10 md:py-14">
      <div className="wrap">
        <div data-anim="card" className="panel-lg relative overflow-hidden">
          <GoldStreaks variant={1} className="inset-x-0 bottom-0 h-[60%] w-full opacity-60" />
          <div className="relative grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-12">
            {/* portrait in a tilted glass frame */}
            <div data-anim="left" className="[perspective:1200px]">
              <Tilt max={10}>
                <div className="relative overflow-hidden rounded-[22px] border border-[rgba(227,168,71,.45)] bg-[linear-gradient(145deg,rgba(255,255,255,.06),rgba(255,255,255,0)_40%)] shadow-[0_0_50px_-15px_rgba(227,168,71,.55)] [transform:rotateY(10deg)_rotateZ(-2deg)]">
                  <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(227,168,71,.18),transparent_70%)]" />
                  <Image src={media.about} alt="Logesh Velmurugan, illustrated, arms crossed and smiling" width={1199} height={1312} sizes="(min-width: 1024px) 34vw, 80vw" className="feather mx-auto h-auto w-[88%] pt-4" />
                </div>
              </Tilt>
            </div>

            <div>
              <span data-anim="fade" className="badge">About Me</span>
              <h2 id="about-title" data-anim="heading" className="h-section mt-4">Behind the <span className="text-gold-grad">Code.</span></h2>
              <p data-anim="fade" data-delay="0.15" className="mt-5 max-w-[32rem] leading-relaxed text-[var(--ivory)]/80">
                I&apos;m Logesh Velmurugan, a passionate developer with a strong foundation in modern web technologies. I love turning ideas into scalable and beautiful digital products.
              </p>
              <StatRow className="mt-8" baseDelay={0.25} />
              <div data-anim="fade" data-delay="0.45" className="mt-8">
                <button type="button" onClick={() => setMore(!more)} aria-expanded={more} aria-controls="about-more" className="btn btn-line !min-h-[2.6rem] !text-[0.82rem]">
                  {more ? "Show Less" : "Know More About Me"} <ArrowRight />
                </button>
              </div>
              {more && (
                <div id="about-more" className="mt-6 space-y-3 text-[0.95rem] leading-relaxed text-[var(--ivory)]/75">
                  <p>I work at WeOne Digital in Coimbatore. I started by turning the UI/UX team&apos;s designs into responsive HTML, CSS and JavaScript, and today I build complete websites in WordPress, Shopify stores and Next.js applications, and look after the agency&apos;s own website, dashboard and CRM.</p>
                  <p>Languages: Tamil, English, Hindi, Marathi, Kannada, Malayalam. <a href={site.resume} download className="u-link text-[var(--gold-2)]">Download my résumé</a>.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
