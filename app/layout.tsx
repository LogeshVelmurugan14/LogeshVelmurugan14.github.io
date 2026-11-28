import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  keywords: ["Logesh Velmurugan", "Full Stack Developer", "Web Developer Coimbatore", "Next.js developer", "Shopify developer", "WordPress developer", "React developer India"],
  authors: [{ name: site.name, url: site.url }],
  openGraph: { title: site.title, description: site.description, url: site.url, siteName: site.name, type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F6F1E8" }, { media: "(prefers-color-scheme: dark)", color: "#000000" }] };

// Hide animated elements only when JS runs; reveal everything if animations haven't started after 4s.
const boot = `(function(){var d=document.documentElement;var t;try{t=localStorage.getItem("lv-theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t})();document.documentElement.classList.add("js");setTimeout(function(){if(!window.__animReady)document.documentElement.classList.remove('js')},4000);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
