import type { Project } from "@/data/projects";
import { BrowserFrame, PhoneFrame } from "./Devices";

const host = (u?: string) => u?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? "";

function Header({ p, n }: { p: Project; n: number }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-accent">{String(n).padStart(2, "0")}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="eyebrow">{p.category} · {p.year}</span>
      </div>
      <h3 id={`p-${p.slug}`} className="mt-5 text-[clamp(2.2rem,4.6vw,4.2rem)] font-extrabold tracking-[-0.045em] leading-[0.95]">{p.title}</h3>
      {p.client !== p.title && <p className="mt-2 text-muted">{p.client}</p>}
    </div>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {p.liveUrl && (
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Visit {host(p.liveUrl)} <span className="ico" aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub <span className="ico" aria-hidden>↗</span></a>}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-3">{label}</p>
      {children}
    </div>
  );
}

function Responsibilities({ p }: { p: Project }) {
  return (
    <ul className="space-y-2.5">
      {p.responsibilities.map((r) => <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed text-paper/90"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{r}</li>)}
    </ul>
  );
}

function Stack({ p }: { p: Project }) {
  return <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>;
}

function Visual({ p, phone = "right", aspect }: { p: Project; phone?: "right" | "left"; aspect?: string }) {
  return (
    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — open live site (new tab)`} className="group relative block pb-[8%]" data-reveal>
      <div className={phone === "right" ? "pr-[10%]" : "pl-[10%]"}>
        <BrowserFrame src={p.images.full} url={host(p.liveUrl)} alt={`${p.title} homepage — hover to scroll`} aspect={aspect} />
      </div>
      <div className={`absolute bottom-0 w-[22%] max-w-[230px] ${phone === "right" ? "right-0" : "left-0"}`}>
        <PhoneFrame src={p.images.mobile} alt={`${p.title} on mobile`} />
      </div>
      <span className="pointer-events-none absolute left-4 top-14 hidden rounded-full bg-bg/80 px-3 py-1.5 font-mono text-[0.68rem] text-paper opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 md:block">Scrolling the live homepage</span>
    </a>
  );
}

/** One project, laid out according to `p.layout`, so consecutive projects never repeat the same composition. */
export default function ProjectFeature({ p, n }: { p: Project; n: number }) {
  if (p.layout === "wide") {
    return (
      <article aria-labelledby={`p-${p.slug}`} className="py-16 md:py-24 border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7"><Header p={p} n={n} /></div>
          <p className="body-lg lg:col-span-5">{p.overview}</p>
        </div>
        <div className="mt-10 md:mt-14"><Visual p={p} aspect="16/8.4" /></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4" data-reveal>
          <Detail label="My role"><Responsibilities p={p} /></Detail>
          <Detail label="Challenge"><p className="body">{p.challenge}</p></Detail>
          <Detail label="Solution"><p className="body">{p.solution}</p></Detail>
          <div className="space-y-6"><Detail label="Stack"><Stack p={p} /></Detail><Links p={p} /></div>
        </div>
      </article>
    );
  }

  if (p.layout === "stacked") {
    return (
      <article aria-labelledby={`p-${p.slug}`} className="py-16 md:py-24 border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-5 space-y-8"><Header p={p} n={n} /><Links p={p} /></div>
          <div className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
            <p className="body-lg sm:col-span-2">{p.overview}</p>
            <Detail label="Challenge"><p className="body">{p.challenge}</p></Detail>
            <Detail label="Solution"><p className="body">{p.solution}</p></Detail>
            <Detail label="My role"><Responsibilities p={p} /></Detail>
            <Detail label="Stack"><Stack p={p} /></Detail>
          </div>
        </div>
        <div className="mt-12 md:mt-16"><Visual p={p} phone="left" aspect="16/8.4" /></div>
      </article>
    );
  }

  const reverse = p.layout === "split-reverse";
  return (
    <article aria-labelledby={`p-${p.slug}`} className="py-16 md:py-24 border-t border-line">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
        <div className={`lg:col-span-7 lg:sticky lg:top-[calc(72px+2rem)] ${reverse ? "lg:order-2" : ""}`}><Visual p={p} phone={reverse ? "left" : "right"} aspect="4/3.3" /></div>
        <div className={`lg:col-span-5 space-y-8 ${reverse ? "lg:order-1" : ""}`} data-reveal>
          <Header p={p} n={n} />
          <p className="body-lg">{p.overview}</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Detail label="Challenge"><p className="body">{p.challenge}</p></Detail>
            <Detail label="Solution"><p className="body">{p.solution}</p></Detail>
          </div>
          <Detail label="My role"><Responsibilities p={p} /></Detail>
          <Detail label="Stack"><Stack p={p} /></Detail>
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}
