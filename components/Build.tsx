"use client";
import Image from "next/image";
import { media, services } from "@/data/site";
import { ArrowRight, Check } from "./Icons";
import { GoldStreaks } from "./Decor";
import { openContact } from "./ContactModal";

export default function Build() {
  return (
    <section aria-labelledby="build-title" className="relative py-10 md:py-14">
      <div className="wrap">
        <div data-anim="card" className="panel-lg relative overflow-hidden">
          <GoldStreaks variant={2} className="inset-x-0 top-0 h-full w-full opacity-50" />
          <div className="relative grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
            <div data-anim="image" className="float">
              <Image src={media.devices} alt="Floating screens: a dashboard, websites and a tablet showing a code symbol" width={1536} height={1024} sizes="(min-width: 1024px) 36vw, 90vw" className="feather h-auto w-full" />
            </div>
            <div>
              <span data-anim="fade" className="badge">What I Can Build</span>
              <h2 id="build-title" data-anim="heading" className="h-section mt-4 !text-[clamp(1.7rem,2.4vw,2.3rem)]">Full-Stack Solutions for Your Business</h2>
              <p data-anim="fade" data-delay="0.15" className="mt-3 max-w-[30rem] leading-relaxed text-[var(--ivory)]/75">From idea to launch — I can build powerful, scalable and modern solutions.</p>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {services.map((s, i) => (
                  <li key={s} data-anim="left" data-delay={(0.2 + i * 0.07).toFixed(2)} className="flex items-center gap-3 text-[0.92rem]"><Check className="shrink-0 drop-shadow-[0_0_8px_rgba(227,168,71,.6)]" />{s}</li>
                ))}
              </ul>
              <div data-anim="pop" data-delay="0.6" className="mt-8 flex justify-end">
                <button type="button" onClick={openContact} className="btn btn-gold !min-h-[2.6rem] !text-[0.85rem]">Let&apos;s Build Together <ArrowRight /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
