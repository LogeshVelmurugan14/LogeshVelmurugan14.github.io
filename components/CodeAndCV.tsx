"use client";
import { useEffect, useRef, useState } from "react";
import { codeLines, journey, site, tools } from "@/data/site";
import { ArrowRight, ExternalArrow } from "./Icons";

// tiny syntax colouring for the typed object literal
function paint(line: string) {
  const parts = line.split(/("[^"]*"?|\/\/.*$|\b(?:const)\b|[{}[\]();,.:])/g).filter(Boolean);
  return parts.map((p, i) => {
    let c = "text-[#E9E4DA]";
    if (p.startsWith("//")) c = "text-[#8A857C] italic";
    else if (p.startsWith("\"")) c = "text-[rgb(var(--a2))]";
    else if (p === "const") c = "text-[rgb(var(--a))] font-semibold";
    else if (/^[{}[\]();,.:]$/.test(p)) c = "text-[#9C978E]";
    else if (/^\s*\w+$/.test(p) && i === 0) c = "text-[rgb(var(--a3))]";
    return <span key={i} className={c}>{p}</span>;
  });
}

/** A terminal that types a short profile as code when it scrolls into view, beside a résumé card. */
export default function CodeAndCV() {
  const full = codeLines.join("\n");
  const [n, setN] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(full.length); return; }
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      const tick = () => { i += full[i] === " " ? 2 : 1; setN(Math.min(i, full.length)); if (i < full.length) timer = window.setTimeout(tick, 22 + Math.random() * 30); };
      timer = window.setTimeout(tick, 400);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [full]);

  const shown = full.slice(0, n).split("\n");
  const typing = n < full.length;

  return (
    <section aria-labelledby="code-title" className="py-12 md:py-16">
      <div className="wrap">
        <span data-anim="fade" className="badge">Behind the Screen</span>
        <h2 id="code-title" data-anim="heading" className="h-section mt-4">Developer at heart, <span className="text-gold-grad">résumé in hand.</span></h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* terminal */}
          <div ref={box} data-anim="card" data-scope="dark" className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0c0c]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[0.75rem] text-white/45">logesh.ts</span>
            </div>
            <pre aria-label={full} className="min-h-[19rem] overflow-x-auto p-5 font-mono text-[0.82rem] leading-[1.75] md:text-[0.9rem]">
              <code aria-hidden>
                {shown.map((l, i) => (
                  <div key={i} className="flex">
                    <span className="mr-5 w-5 shrink-0 select-none text-right text-white/25">{i + 1}</span>
                    <span className="whitespace-pre">{paint(l)}{i === shown.length - 1 && <span className={`ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-[rgb(var(--a2))] ${typing ? "" : "animate-pulse"}`} />}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>

          {/* résumé card */}
          <div data-anim="card" data-delay="0.12" className="card relative flex flex-col p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--gold-2)]">Résumé</p>
                <h3 className="mt-2 text-[1.5rem] font-extrabold tracking-[-0.02em]">{site.name}</h3>
                <p className="text-[var(--muted)]">Full Stack Developer · Coimbatore, India</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--glow)] text-[0.7rem] font-bold text-[var(--gold-2)]">PDF</span>
            </div>
            <ul className="mt-6 space-y-4 border-t border-[var(--border)] pt-5">
              {journey.map((j) => (
                <li key={j.title} className="grid grid-cols-[auto_1fr] gap-x-3">
                  <span className="mt-[0.45rem] h-2 w-2 rotate-45 bg-[var(--gold)]" />
                  <div><p className="font-semibold">{j.title}</p><p className="text-[0.85rem] text-[var(--muted)]">{j.org} · {j.period}</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {tools.slice(0, 6).map((t) => <span key={t.name} className="rounded-full border border-[var(--border)] px-3 py-1 text-[0.75rem] text-[var(--ivory)]/80">{t.name}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <a href={site.resume} download className="btn btn-gold !min-h-[2.6rem] !text-[0.85rem]">Download <ArrowRight /></a>
              <a href={site.resume} target="_blank" rel="noopener" className="btn btn-line !min-h-[2.6rem] !text-[0.85rem]">View PDF <ExternalArrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
