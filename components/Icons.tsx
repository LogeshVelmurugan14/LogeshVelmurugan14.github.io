type P = { className?: string };
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowRight = ({ className = "arr" }: P) => (<svg className={className} aria-hidden width="15" height="15" viewBox="0 0 16 16" {...s}><path d="M2.5 8h11M9.5 4l4 4-4 4" /></svg>);
export const ChevronLeft = ({ className }: P) => (<svg className={className} aria-hidden width="16" height="16" viewBox="0 0 16 16" {...s}><path d="M10 3 5 8l5 5" /></svg>);
export const ChevronRight = ({ className }: P) => (<svg className={className} aria-hidden width="16" height="16" viewBox="0 0 16 16" {...s}><path d="m6 3 5 5-5 5" /></svg>);
export const ExternalArrow = ({ className }: P) => (<svg className={className} aria-hidden width="14" height="14" viewBox="0 0 16 16" {...s}><path d="M5 11 11 5M6 5h5v5" /></svg>);
export const Mail = ({ className }: P) => (<svg className={className} aria-hidden width="18" height="18" viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>);
export const Close = ({ className }: P) => (<svg className={className} aria-hidden width="18" height="18" viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M18 6 6 18" /></svg>);

/** Outline icons for the stat cards (stroke follows the accent colour). */
const statPaths = {
  briefcase: ["M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M3 13h18", "M10 13v1.5h4V13"],
  trophy: ["M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", "M4 22h16", "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", "M18 2H6v7a6 6 0 0 0 12 0V2Z"],
  pin: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],
  rocket: ["M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z", "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z", "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"],
};
export function StatIcon({ name, className = "" }: { name: keyof typeof statPaths; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" className={`text-[var(--gold-2)] ${className}`} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {statPaths[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

/** Outline check in a circle, for feature lists. */
export const Check = ({ className = "" }: P) => (
  <svg aria-hidden viewBox="0 0 24 24" width="19" height="19" className={`text-[var(--gold)] ${className}`} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8 12.3 2.7 2.7L16 9.5" />
  </svg>
);
