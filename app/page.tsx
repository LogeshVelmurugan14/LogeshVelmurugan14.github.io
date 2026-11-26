import Portfolio from "@/components/Portfolio";
import { site } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Web Developer",
    url: site.url,
    sameAs: [site.linkedin, site.github],
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressCountry: "IN" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Portfolio />
    </>
  );
}
