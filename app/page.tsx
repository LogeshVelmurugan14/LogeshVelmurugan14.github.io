import Portfolio from "@/components/Portfolio";
import { site } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Creative Developer",
    worksFor: { "@type": "Organization", name: "Weone Digital" },
    url: site.url,
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["Next.js", "React", "WordPress", "Shopify", "PHP", "Node.js"],
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressCountry: "IN" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Portfolio />
    </>
  );
}
