import Portfolio from "@/components/Portfolio";
import { site } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Full Stack Developer",
    worksFor: { "@type": "Organization", name: "WeOne Digital Pvt. Ltd." },
    url: site.url,
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["Next.js", "React", "TypeScript", "WordPress", "Shopify", "PHP", "Node.js", "MongoDB", "MySQL", "Java", "Spring Boot"],
    image: `${site.url}/og.png`,
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressCountry: "IN" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Portfolio />
    </>
  );
}
