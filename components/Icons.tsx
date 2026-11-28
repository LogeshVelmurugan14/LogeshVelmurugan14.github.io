type P = { className?: string };
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowRight = ({ className = "arr" }: P) => (<svg className={className} aria-hidden width="15" height="15" viewBox="0 0 16 16" {...s}><path d="M2.5 8h11M9.5 4l4 4-4 4" /></svg>);
export const ChevronLeft = ({ className }: P) => (<svg className={className} aria-hidden width="16" height="16" viewBox="0 0 16 16" {...s}><path d="M10 3 5 8l5 5" /></svg>);
export const ChevronRight = ({ className }: P) => (<svg className={className} aria-hidden width="16" height="16" viewBox="0 0 16 16" {...s}><path d="m6 3 5 5-5 5" /></svg>);
export const ExternalArrow = ({ className }: P) => (<svg className={className} aria-hidden width="14" height="14" viewBox="0 0 16 16" {...s}><path d="M5 11 11 5M6 5h5v5" /></svg>);
export const Mail = ({ className }: P) => (<svg className={className} aria-hidden width="18" height="18" viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>);
export const Close = ({ className }: P) => (<svg className={className} aria-hidden width="18" height="18" viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M18 6 6 18" /></svg>);

/** Solid gold glyphs for the stat rows. */
export function StatIcon({ name, className = "" }: { name: "briefcase" | "trophy" | "pin" | "rocket"; className?: string }) {
  const d = {
    briefcase: "M9 4h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H2V9a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2zm0 3h6V6H9zM2 13.5h8v1.5h4v-1.5h8V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z",
    trophy: "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v4H8v-4h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm-1 4v1a2 2 0 0 0 1.4 1.9A6 6 0 0 1 7 8V7zm12 0v1c0 .7-.1 1.3-.4 1.9A2 2 0 0 0 19 8V7z",
    pin: "M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
    rocket: "M14.5 2.5c3 0 5.6.6 6.5 1.5.9.9 1.5 3.5 1.5 6.5-2.2 3.4-5.3 5.8-8.3 7.4l-.7 3.6-3.5-2.5-4.4-4.4L3.1 11l3.6-.7C8.3 7.3 10.9 4.4 14.5 2.5zM15 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5.5 15.2l3.3 3.3c-1.1 1.4-3.3 2.1-5.5 2.2.1-2.2.8-4.4 2.2-5.5z",
  }[name];
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} width="26" height="26">
      <defs><linearGradient id={`g-${name}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "rgb(var(--a3))" }} /><stop offset="1" style={{ stopColor: "rgb(var(--a4))" }} /></linearGradient></defs>
      <path d={d} fill={`url(#g-${name})`} fillRule="evenodd" />
    </svg>
  );
}

export const Check = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 20 20" width="18" height="18" className={className}>
    <circle cx="10" cy="10" r="9" fill="url(#chk)" />
    <defs><linearGradient id="chk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "rgb(var(--a3))" }} /><stop offset="1" style={{ stopColor: "rgb(var(--a4))" }} /></linearGradient></defs>
    <path d="m6 10.2 2.6 2.6L14 7.6" fill="none" stroke="rgb(var(--on-accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
