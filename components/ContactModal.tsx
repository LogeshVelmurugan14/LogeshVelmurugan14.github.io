"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { site } from "@/data/site";
import { getLenis } from "@/lib/lenis";
import { isReduced } from "@/lib/motion";
import { ArrowRight, Close } from "./Icons";

/** Any button can open the contact form: openContact(). */
export const openContact = () => window.dispatchEvent(new Event("lv:contact"));

type Fields = { name: string; email: string; message: string };
const EMPTY: Fields = { name: "", email: "", message: "" };

/**
 * Delivery: 1) NEXT_PUBLIC_FORM_ENDPOINT (Formspree / Web3Forms) if set, 2) Netlify Forms on Netlify,
 * 3) otherwise FormSubmit (formsubmit.co), which emails site.email directly with no account
 * (the very first message sends a one-time activation link to that inbox).
 */
async function send(f: Fields) {
  const subject = `Portfolio enquiry from ${f.name}`;
  if (site.onNetlify && !site.formEndpoint) {
    const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ "form-name": "contact", ...f, subject }).toString() });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return;
  }
  const custom = !!site.formEndpoint;
  const url = custom ? site.formEndpoint : `https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`;
  const payload = custom
    ? { ...f, subject, ...(site.formAccessKey ? { access_key: site.formAccessKey } : {}) }
    : { ...f, _subject: subject, _replyto: f.email, _template: "table", _captcha: "false" };
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
  let body: { success?: boolean | string; ok?: boolean; error?: string; message?: string } = {};
  try { body = await res.json(); } catch { /* non-JSON */ }
  if (!res.ok || body.success === false || body.success === "false" || body.ok === false) throw new Error(body.error || body.message || `status ${res.status}`);
}

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const on = () => { opener.current = document.activeElement; setOpen(true); };
    window.addEventListener("lv:contact", on);
    return () => window.removeEventListener("lv:contact", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    if (!isReduced() && dialog.current) gsap.fromTo(dialog.current, { autoAlpha: 0, y: 30, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "expo.out" });
    dialog.current?.querySelector<HTMLElement>("input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && dialog.current) {
        const fs = Array.from(dialog.current.querySelectorAll<HTMLElement>("a,button,input,textarea"));
        if (e.shiftKey && document.activeElement === fs[0]) { e.preventDefault(); fs[fs.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === fs[fs.length - 1]) { e.preventDefault(); fs[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; getLenis()?.start(); (opener.current as HTMLElement | null)?.focus?.(); };
  }, [open]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Partial<Fields> = {};
    if (f.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = "Please enter a valid email address.";
    if (f.message.trim().length < 10) er.message = "Please write at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try { await send(f); setStatus("sent"); setF(EMPTY); }
    catch (x) { setStatus("error"); setMsg(x instanceof Error && x.message === "NOT_CONFIGURED" ? "The form isn't connected to a mail service here, so nothing was sent." : `Your message couldn't be sent (${x instanceof Error ? x.message : "network error"}).`); }
  }

  if (!open) return null;
  const field = (k: keyof Fields) => `w-full rounded-xl border bg-[var(--surface-2)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--gold-2)] placeholder:text-[var(--muted)]/70 ${errors[k] ? "border-[#E8A3A3]" : "border-[rgb(var(--a)/.3)]"}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(f.message)}`;

  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="contact-title" className="panel-lg relative w-full max-w-lg p-6 md:p-8">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--ivory)] hover:bg-[var(--glow)]"><Close /></button>
        <span className="badge">Contact</span>
        <h2 id="contact-title" className="mt-3 text-2xl font-extrabold tracking-tight">Let&apos;s create something <span className="text-gold-grad">amazing together.</span></h2>
        <form name="contact" onSubmit={submit} noValidate className="mt-6 space-y-4">
          {(["name", "email", "message"] as const).map((k) => (
            <div key={k}>
              <label htmlFor={`c-${k}`} className="mb-1.5 block text-xs font-semibold text-[var(--ivory)]/80">{k === "name" ? "Your name" : k === "email" ? "Email address" : "Project details"}</label>
              {k === "message"
                ? <textarea id="c-message" rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} className={`${field("message")} resize-y`} />
                : <input id={`c-${k}`} type={k === "email" ? "email" : "text"} autoComplete={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={field(k)} />}
              {errors[k] && <p id={`e-${k}`} className="mt-1 text-xs text-[#E8A3A3]">{errors[k]}</p>}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button type="submit" disabled={status === "sending"} className="btn btn-gold disabled:opacity-60">{status === "sending" ? "Sending" : <>Send Message <ArrowRight /></>}</button>
            <a href={`mailto:${site.email}`} className="u-link text-sm text-[var(--muted)]">{site.email}</a>
          </div>
          <div aria-live="polite" className="text-sm">
            {status === "sent" && <p className="text-[var(--gold-2)]">Thanks, your message was sent. I&apos;ll reply by email.</p>}
            {status === "error" && <p className="text-[#E8A3A3]">{msg} <a href={mailto} className="u-link text-[var(--ivory)]">Email me instead</a>.</p>}
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
