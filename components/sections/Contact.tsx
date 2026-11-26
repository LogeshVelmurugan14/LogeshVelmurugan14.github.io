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

  const field = "w-full rounded-lg border bg-ink/70 px-4 py-3 text-ivory placeholder:text-stone/60 focus:border-gold outline-none";
  const cls = (k: keyof Fields) => `${field} ${errors[k] ? "border-red-400/70" : "border-stone/30"}`;

  return (
    <section id="contact" ref={ref} className="section">
      <div className="mx-auto w-full max-w-7xl">
        <div className="md:w-[52%]">
          <p data-reveal className="label mb-4">05 — Contact</p>
          <h2 data-reveal className="text-4xl md:text-6xl font-extrabold tracking-tight">LET&apos;S BUILD <span className="text-gold">SOMETHING.</span></h2>
          <form data-reveal onSubmit={submit} noValidate className="panel mt-8 p-6 space-y-4">
            <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            <div>
              <label htmlFor="c-name" className="label block mb-1.5">Name</label>
              <input id="c-name" className={cls("name")} value={f.name} onChange={set("name")} autoComplete="name"
                aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
              {errors.name && <p id="e-name" className="mt-1 text-sm text-red-300">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="label block mb-1.5">Email</label>
              <input id="c-email" type="email" className={cls("email")} value={f.email} onChange={set("email")} autoComplete="email"
                aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
              {errors.email && <p id="e-email" className="mt-1 text-sm text-red-300">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="c-msg" className="label block mb-1.5">Message</label>
              <textarea id="c-msg" rows={5} className={cls("message")} value={f.message} onChange={set("message")}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
              {errors.message && <p id="e-msg" className="mt-1 text-sm text-red-300">{errors.message}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-gold disabled:opacity-60" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <div aria-live="polite" className="text-sm">
                {status.kind === "success" && <p className="text-softgold">Thanks — your message was sent.</p>}
                {status.kind === "error" && <p className="text-red-300">{status.msg}</p>}
              </div>
            </div>
          </form>
          <ul data-reveal className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><a className="underline underline-offset-4 hover:text-softgold" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="underline underline-offset-4 hover:text-softgold" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="underline underline-offset-4 hover:text-softgold" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="underline underline-offset-4 hover:text-softgold" href={site.resume} download>Download Resume</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
