import type { Project } from "@/data/projects";
import DeviceMockup from "./DeviceMockup";

/** One editorial project entry. Reusable: everything comes from data/projects.ts. */
export default function ProjectRow({ project, index, flip, onFocus }: { project: Project; index: number; flip?: boolean; onFocus?: () => void }) {
  const p = project;
  const n = String(index + 1).padStart(2, "0");
  return (
    <article onMouseEnter={onFocus} onFocus={onFocus} aria-labelledby={`p-${p.slug}`}
      className="grid items-center gap-8 md:gap-14 border-t border-ivory/10 py-14 md:py-20 md:grid-cols-12">
      <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        {p.images ? (
          <DeviceMockup desktop={p.images.desktop} mobile={p.images.mobile} title={p.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? p.title} />
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-ivory/[0.12] bg-[radial-gradient(80%_80%_at_30%_20%,rgba(214,168,95,0.16),transparent_60%),#161514] p-8 flex flex-col justify-between">
            <p className="label">{p.category}</p>
            <p className="font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2rem,4.4vw,4rem)]">
              {p.stack.slice(1, 3).join(" + ")}<br /><span className="text-gold">{p.stack[3] ?? ""}</span>
            </p>
            <p className="label-muted">{p.client} · No public demo</p>
          </div>
        )}
      </div>
      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-gold">{n}</span>
          <span className="h-px flex-1 bg-ivory/10" />
          <span className="label-muted">{p.category}</span>
        </div>
        <h3 id={`p-${p.slug}`} className="mt-5 text-[clamp(2rem,3.6vw,3.3rem)] font-extrabold uppercase tracking-[-0.04em] leading-[0.95]">{p.title}</h3>
        {p.client !== p.title && <p className="mt-2 text-sm text-stone">{p.client}</p>}
        <p className="lede mt-5">{p.description}</p>
        <ul className="mt-6 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-ivory/85"><span className="mt-2 h-px w-4 shrink-0 bg-gold" />{h}</li>
          ))}
        </ul>
        <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
          <dt className="label-muted pt-1">Role</dt><dd>{p.role}</dd>
          <dt className="label-muted pt-1.5">Stack</dt>
          <dd className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip !text-[0.75rem]">{s}</span>)}</dd>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.liveUrl && <a className="btn btn-gold !py-3" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site <span className="arrow">↗</span><span className="sr-only"> (opens {p.title} in a new tab)</span></a>}
          {p.repoUrl && <a className="btn btn-ghost !py-3" href={p.repoUrl} target="_blank" rel="noopener noreferrer">Source code <span className="arrow">↗</span></a>}
        </div>
      </div>
    </article>
  );
}
