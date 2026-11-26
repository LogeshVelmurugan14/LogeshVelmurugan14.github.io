import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-ink border-t border-ivory/[0.08]">
      <div className="shell py-14 md:py-20">
        <p aria-hidden className="font-extrabold uppercase tracking-[-0.05em] leading-[0.85] text-[clamp(2.6rem,10.5vw,10rem)] text-ivory/[0.06] select-none">
          Logesh<br className="sm:hidden" /> Velmurugan
        </p>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-muted">© {new Date().getFullYear()} {site.name}</p>
            <p className="mt-2 text-sm text-stone">Designed and built in {site.location} with Next.js, Three.js and GSAP.</p>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            <li><a className="link-u hover:text-softgold" href={`mailto:${site.email}`}>Email</a></li>
            <li><a className="link-u hover:text-softgold" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link-u hover:text-softgold" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="link-u hover:text-softgold" href={site.resume} download>Resume</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
