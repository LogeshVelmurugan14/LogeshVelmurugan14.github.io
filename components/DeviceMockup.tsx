import Image from "next/image";

/** Desktop browser frame + phone frame around real screenshots. Either image is optional. */
export default function DeviceMockup({ desktop, mobile, title, priority = false }: { desktop?: string; mobile?: string; title: string; priority?: boolean }) {
  return (
    <div className="relative pb-[6%] pr-[7%]">
      {desktop && (
        <figure className="overflow-hidden rounded-[10px] border border-ivory/[0.12] bg-graphite shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2 border-b border-ivory/[0.08] px-3 py-2">
            <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-ivory/15" />)}</span>
            <span className="mx-auto max-w-[60%] truncate rounded-full bg-ink/70 px-3 py-0.5 font-mono text-[0.6rem] text-stone">{title}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image src={desktop} alt={`${title} — desktop screenshot`} fill sizes="(max-width: 768px) 92vw, 50vw" className="object-cover object-top" priority={priority} />
          </div>
        </figure>
      )}
      {mobile && (
        <figure className="absolute bottom-0 right-0 w-[24%] min-w-[78px] overflow-hidden rounded-[14px] border-[3px] border-[#222] bg-[#222] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.95)] ring-1 ring-gold/40">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[10px]">
            <Image src={mobile} alt={`${title} — mobile screenshot`} fill sizes="160px" className="object-cover object-top" />
          </div>
        </figure>
      )}
    </div>
  );
}
