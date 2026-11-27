"use client";
import Image from "next/image";
import { site } from "@/data/site";
import { Logo } from "./Header";
import { ArrowRight, Mail } from "./Icons";
import { openContact } from "./ContactModal";

const socials = [
  { label: "LinkedIn", href: site.linkedin, icon: <Image src="/icons/linkedin.svg" alt="" width={18} height={18} /> },
  { label: "GitHub", href: site.github, icon: <Image src="/icons/github.svg" alt="" width={18} height={18} /> },
  { label: `Email ${site.email}`, href: `mailto:${site.email}`, icon: <Mail /> },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-8 border-t border-[rgba(227,168,71,.18)] bg-[linear-gradient(180deg,rgba(227,168,71,.05),transparent_40%)]">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div data-anim="left" className="flex items-center gap-5">
          <Logo className="text-[2.6rem]" />
          <p className="text-[0.95rem] text-[var(--gold-2)]">Let&apos;s create something amazing together.</p>
        </div>
        <div data-anim="right" className="flex flex-wrap items-center gap-3">
          {socials.map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(227,168,71,.35)] text-[var(--ivory)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-2)] hover:shadow-[0_0_18px_rgba(227,168,71,.45)]">{s.icon}</a>
          ))}
          <button type="button" onClick={openContact} className="btn btn-line ml-2">Contact Me <ArrowRight /></button>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-[rgba(227,168,71,.12)] py-5 text-xs text-[var(--muted)] sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Logesh Velmurugan. All rights reserved.</p>
        <a href={site.resume} download className="u-link w-fit">Download Résumé</a>
      </div>
    </footer>
  );
}
