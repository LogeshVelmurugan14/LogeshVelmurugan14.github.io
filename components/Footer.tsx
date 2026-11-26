"use client";
import { nav, site } from "@/data/site";
import { scrollToId } from "@/lib/lenis";

export default function Footer() {
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToId(id); };
  return (
    <footer className="border-t border-line">
      <div className="wrap py-16 md:py-20">
        <a href={`mailto:${site.email}`} className="group inline-block">
          <span className="eyebrow block mb-4">Start a conversation</span>
          <span className="block text-[clamp(2.2rem,7cqi,6rem)] font-extrabold tracking-[-0.05em] leading-[0.95]">
            Let&apos;s work together<span className="inline-block text-accent transition-transform duration-300 group-hover:translate-x-2" aria-hidden> →</span>
          </span>
        </a>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-extrabold tracking-tight">Logesh Velmurugan</p>
            <p className="mt-2 text-sm text-muted">{site.role}<br />{site.location}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Sections</p>
            <ul className="space-y-2 text-sm">
              {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} onClick={go(n.id)} className="link">{n.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2 text-sm">
              <li><a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              <li><a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              <li><a className="link" href={site.resume} download>Résumé (PDF) ↓</a></li>
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-6 lg:items-end">
            <a href="#top" onClick={go("top")} className="btn btn-outline !min-h-[2.6rem] self-start lg:self-end">Back to top ↑</a>
            <p className="text-xs text-muted">© {new Date().getFullYear()} {site.name}. Built with Next.js and GSAP.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
