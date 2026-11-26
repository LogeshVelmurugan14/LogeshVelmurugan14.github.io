"use client";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { useReveal } from "../useReveal";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; msg: string };

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  if (f.message.length > 4000) e.message = "Please keep it under 4000 characters.";
  return e;
}

/**
 * Sends the message using whichever service is configured:
 * 1. NEXT_PUBLIC_FORM_ENDPOINT (Formspree / Web3Forms) — JSON POST
 * 2. Netlify Forms when deployed on Netlify (form definition in /public/__forms.html)
 * Otherwise it says honestly that nothing was sent and offers a pre-filled email.
 */
async function send(f: Fields) {
  if (site.formEndpoint) {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...f, ...(site.formAccessKey ? { access_key: site.formAccessKey } : {}) }),
    });
    let body: { success?: boolean; ok?: boolean; error?: string; message?: string } = {};
    try { body = await res.json(); } catch { /* non-JSON */ }
    if (!res.ok || body.success === false || body.ok === false) throw new Error(body.error || body.message || `status ${res.status}`);
    return;
  }
  if (site.onNetlify) {
    const res = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "contact", ...f }).toString(),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return;
  }
  throw new Error("NOT_CONFIGURED");
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const trap = useRef<HTMLInputElement>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(f.subject || "Project enquiry")}&body=${encodeURIComponent(`${f.message}\n\n— ${f.name}${f.email ? ` (${f.email})` : ""}`)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (trap.current?.value) return; // bots fill the hidden field
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) { (document.querySelector("#contact [aria-invalid='true']") as HTMLElement | null)?.focus(); return; }
    setStatus({ kind: "sending" });
    try {
      await send(f);
      setStatus({ kind: "success" });
      setF(EMPTY);
    } catch (err) {
      const msg = err instanceof Error && err.message === "NOT_CONFIGURED"
        ? "The form isn't connected to a mail service in this environment, so nothing was sent."
        : `Your message couldn't be sent (${err instanceof Error ? err.message : "network error"}).`;
      setStatus({ kind: "error", msg });
    }
  }

  const input = (k: keyof Fields) =>
    `w-full rounded-[10px] border bg-bg px-4 py-3.5 text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent ${errors[k] ? "border-red-400/70" : "border-line"}`;

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="section border-t border-line bg-surface">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow eyebrow-accent mb-5" data-reveal>05 — Contact</p>
          <h2 id="contact-title" className="h-section" data-reveal>Have a project<br />in mind?</h2>
          <p className="body-lg mt-6 max-w-md" data-reveal>A website, a Shopify store or a web application — tell me what you&apos;re building and I&apos;ll get back to you.</p>

          <ul className="mt-10 border-t border-line" data-reveal>
            {[
              { k: "Email", v: site.email, href: `mailto:${site.email}` },
              { k: "LinkedIn", v: "in/logesh-velmurugan", href: site.linkedin, ext: true },
              { k: "GitHub", v: "Logesh-Velmurugan", href: site.github, ext: true },
              { k: "Résumé", v: "Download PDF", href: site.resume, dl: true },
            ].map((l) => (
              <li key={l.k} className="border-b border-line">
                <a href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(l.dl ? { download: true } : {})}
                  className="group flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="eyebrow block">{l.k}</span>
                    <span className="mt-1 block truncate text-[1.05rem] font-semibold transition-colors group-hover:text-accent">{l.v}</span>
                  </span>
                  <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">{l.dl ? "↓" : "↗"}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted" data-reveal>Based in {site.location}.</p>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <form name="contact" onSubmit={submit} noValidate className="rounded-[14px] border border-line bg-bg/60 p-6 md:p-10" aria-describedby="form-status">
            <input ref={trap} name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-2 block text-sm font-semibold">Name</label>
                <input id="c-name" name="name" className={input("name")} value={f.name} onChange={set("name")} autoComplete="name" placeholder="Your name"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                {errors.name && <p id="e-name" className="mt-1.5 text-sm text-red-300">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-email" className="mb-2 block text-sm font-semibold">Email</label>
                <input id="c-email" name="email" type="email" className={input("email")} value={f.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                {errors.email && <p id="e-email" className="mt-1.5 text-sm text-red-300">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-subject" className="mb-2 block text-sm font-semibold">Subject</label>
                <input id="c-subject" name="subject" className={input("subject")} value={f.subject} onChange={set("subject")} placeholder="New website, Shopify store, web app…"
                  aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "e-subject" : undefined} />
                {errors.subject && <p id="e-subject" className="mt-1.5 text-sm text-red-300">{errors.subject}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-msg" className="mb-2 block text-sm font-semibold">Message</label>
                <textarea id="c-msg" name="message" rows={6} className={`${input("message")} resize-y min-h-[9rem]`} value={f.message} onChange={set("message")} placeholder="A few lines about the project, timeline and budget."
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
                {errors.message && <p id="e-msg" className="mt-1.5 text-sm text-red-300">{errors.message}</p>}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn btn-primary disabled:opacity-60" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : <>Send message <span className="ico" aria-hidden>→</span></>}
              </button>
              <div id="form-status" aria-live="polite" className="min-w-[12rem] flex-1 text-sm">
                {status.kind === "success" && <p className="text-accent2">Thanks — your message was sent. I&apos;ll reply by email.</p>}
                {status.kind === "error" && (
                  <p className="text-red-300">{status.msg} <a href={mailto} className="link font-semibold text-paper">Send it by email instead</a>.</p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
