"use client";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { useReveal } from "../useReveal";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; msg: string };

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  if (f.message.length > 4000) e.message = "Message is too long (max 4000 characters).";
  return e;
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [f, setF] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const trap = useRef<HTMLInputElement>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (trap.current?.value) return; // honeypot: bots fill this
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      (document.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus();
      return;
    }
    if (!site.formEndpoint) {
      setStatus({ kind: "error", msg: `The contact form isn't connected to a service yet, so nothing was sent. Please email ${site.email} directly.` });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...f,
          ...(site.formAccessKey ? { access_key: site.formAccessKey, subject: `Portfolio message from ${f.name}` } : {}),
        }),
      });
      let body: { success?: boolean; ok?: boolean; error?: string; message?: string } = {};
      try { body = await res.json(); } catch { /* non-JSON response */ }
      if (!res.ok || body.success === false || body.ok === false) {
        throw new Error(body.error || body.message || `Server responded with ${res.status}`);
      }
      setStatus({ kind: "success" });
      setF({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ kind: "error", msg: `Your message could not be sent (${err instanceof Error ? err.message : "network error"}). Please try again or email ${site.email}.` });
    }
  }

  const field = "peer w-full border-0 border-b bg-transparent px-0 pt-6 pb-2.5 text-ivory outline-none transition-colors focus:border-gold placeholder-transparent";
  const cls = (k: keyof Fields) => `${field} ${errors[k] ? "border-red-400/70" : "border-ivory/20"}`;
  const lab = "label-muted absolute left-0 top-0 transition-colors peer-focus:!text-gold";

  return (
    <section id="contact" ref={ref} className="section">
      <div className="shell">
        <div className="md:w-[54%] lg:w-[48%]">
          <p data-reveal className="chapter label mb-6">05 — Contact</p>
          <h2 data-reveal className="h2">Let&apos;s build<br /><span className="text-gold">something.</span></h2>
          <p data-reveal className="lede mt-6 max-w-lg">Have a website, an application or an idea that needs building? Tell me about it — I usually reply within a day.</p>

          <form data-reveal onSubmit={submit} noValidate className="plate mt-8 p-6 md:p-8 space-y-6">
            <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="relative">
                <input id="c-name" placeholder="Name" className={cls("name")} value={f.name} onChange={set("name")} autoComplete="name"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                <label htmlFor="c-name" className={lab}>Your name</label>
                {errors.name && <p id="e-name" className="mt-1.5 text-sm text-red-300">{errors.name}</p>}
              </div>
              <div className="relative">
                <input id="c-email" type="email" placeholder="Email" className={cls("email")} value={f.email} onChange={set("email")} autoComplete="email"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                <label htmlFor="c-email" className={lab}>Email address</label>
                {errors.email && <p id="e-email" className="mt-1.5 text-sm text-red-300">{errors.email}</p>}
              </div>
            </div>
            <div className="relative">
              <textarea id="c-msg" rows={4} placeholder="Message" className={`${cls("message")} resize-none`} value={f.message} onChange={set("message")}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
              <label htmlFor="c-msg" className={lab}>Project details</label>
              {errors.message && <p id="e-msg" className="mt-1.5 text-sm text-red-300">{errors.message}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" className="btn btn-gold disabled:opacity-60" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : <>Send message <span className="arrow">→</span></>}
              </button>
              <div aria-live="polite" className="text-sm flex-1 min-w-[12rem]">
                {status.kind === "success" && <p className="text-softgold">Thanks — your message was sent.</p>}
                {status.kind === "error" && <p className="text-red-300">{status.msg}</p>}
              </div>
            </div>
          </form>

          <ul data-reveal className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-ivory/10 bg-ivory/10 sm:grid-cols-2">
            {[
              { k: "Email", v: site.email, href: `mailto:${site.email}` },
              { k: "LinkedIn", v: "Logesh Velmurugan", href: site.linkedin, ext: true },
              { k: "GitHub", v: "Logesh-Velmurugan", href: site.github, ext: true },
              { k: "Résumé", v: "Download PDF", href: site.resume, dl: true },
            ].map((l) => (
              <li key={l.k} className="bg-ink/80 backdrop-blur">
                <a href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(l.dl ? { download: true } : {})}
                  className="group flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-ivory/[0.03]">
                  <span className="min-w-0">
                    <span className="label-muted block">{l.k}</span>
                    <span className="mt-1 block truncate text-sm font-semibold group-hover:text-softgold">{l.v}</span>
                  </span>
                  <span className="text-gold transition-transform group-hover:translate-x-1" aria-hidden>{l.dl ? "↓" : "↗"}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
