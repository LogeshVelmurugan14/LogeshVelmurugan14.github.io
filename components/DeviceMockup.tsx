import type { Project } from "@/data/projects";

/** Pure-CSS device frames with abstract placeholder UI. Swap for real screenshots via <img> later. */
export default function DeviceMockup({ device, label }: { device: Project["device"]; label: string }) {
  const Desktop = (
    <div className="w-full rounded-md border border-stone/30 bg-graphite overflow-hidden shadow-lg">
      <div className="flex items-center gap-1 px-2 py-1 border-b border-stone/20">
        {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-stone/40" />)}
      </div>
      <div className="aspect-[16/10] p-3 space-y-2 bg-gradient-to-br from-ink to-graphite">
        <div className="h-2 w-1/3 rounded bg-gold/70" />
        <div className="h-1.5 w-2/3 rounded bg-stone/30" />
        <div className="grid grid-cols-3 gap-2 pt-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded bg-stone/15" />)}</div>
      </div>
    </div>
  );
  const Phone = (
    <div className="w-[26%] shrink-0 rounded-xl border border-stone/40 bg-graphite p-1 shadow-lg">
      <div className="aspect-[9/17] rounded-lg bg-gradient-to-b from-ink to-graphite p-1.5 space-y-1.5">
        <div className="h-1.5 w-1/2 rounded bg-gold/70" />
        <div className="h-8 rounded bg-stone/15" />
        <div className="h-1 w-3/4 rounded bg-stone/30" />
      </div>
    </div>
  );
  return (
    <div role="img" aria-label={`${label} mockup (placeholder)`} className="flex items-end gap-3">
      {device !== "phone" && Desktop}
      {device !== "desktop" && Phone}
    </div>
  );
}
