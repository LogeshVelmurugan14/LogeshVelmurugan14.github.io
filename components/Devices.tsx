import Image from "next/image";

/** Browser window around a full-page screenshot. Hover (or focus inside) scrolls through the page. */
export function BrowserFrame({ src, url, alt, aspect = "16/10", priority = false, sizes = "(min-width: 1024px) 60vw, 90vw" }:
  { src: string; url: string; alt: string; aspect?: string; priority?: boolean; sizes?: string }) {
  return (
    <figure className="overflow-hidden rounded-[14px] border border-line bg-surface2 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-paper/15" />)}</span>
        <span className="mx-auto truncate rounded-md bg-bg/70 px-3 py-1 font-mono text-[0.68rem] text-muted max-w-[65%]">{url}</span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div className="preview" style={{ aspectRatio: aspect }}>
        <Image src={src} alt={alt} width={1440} height={2600} sizes={sizes} priority={priority} />
      </div>
    </figure>
  );
}

/** Phone with a mobile screenshot. */
export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[22px] border-[5px] border-[#262421] bg-[#262421] shadow-[0_40px_80px_-25px_rgba(0,0,0,0.9)] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[17px] bg-white">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 220px, 34vw" className="object-cover object-top" />
      </div>
    </figure>
  );
}
