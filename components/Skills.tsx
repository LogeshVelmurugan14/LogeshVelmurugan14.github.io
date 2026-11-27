"use client";
import Image from "next/image";
import { media, tools } from "@/data/site";
import { Orbit, Tilt } from "./Decor";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-12 md:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_60%_at_85%_55%,rgba(227,168,71,.12),transparent_70%)]" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.75fr_1fr]">
        <div>
          <span data-anim="fade" className="badge">Tools &amp; Skills</span>
          <h2 id="skills-title" data-anim="heading" className="h-section mt-4">Technologies I Work With.</h2>
          <p data-anim="fade" data-delay="0.15" className="mt-3 text-[var(--ivory)]/75">Modern tools. Better solutions.</p>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {tools.map((t, i) => (
              <li key={t.name} data-anim="card" data-delay={(0.05 * i).toFixed(2)}>
                <Tilt max={12}>
                  <div className="card card-hover group flex aspect-[1.18] flex-col items-center justify-center gap-2.5 px-2">
                    <Image src={`/icons/${t.icon}.svg`} alt="" width={34} height={34} className={`h-[34px] w-[34px] ${t.icon === "nextdotjs" ? "icon-mono" : ""} transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110`} />
                    <span className="text-center text-[0.8rem] font-semibold">{t.name}</span>
                  </div>
                </Tilt>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-[min(100%,440px)]">
          <Orbit className="bottom-[4%] left-1/2 w-[118%] -translate-x-1/2" />
          <div data-anim="image" data-parallax="-30" className="stage float relative [animation-delay:-2s]">
            <Image src={media.laptop} alt="Open laptop with a glowing gold screen" width={1312} height={1199} sizes="(min-width: 1024px) 28vw, 80vw" className="feather h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
