// Featured client work. Screenshots in /public/projects were captured from the live sites.
// To add a project: add an object and drop <slug>-full.jpg (1440 wide, full page) and <slug>-mobile.jpg (390×844) into /public/projects.
// `layout` picks the composition used for it in the Work section.
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  overview: string;
  responsibilities: string[];
  challenge: string;
  solution: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  images: { full: string; mobile: string };
  layout: "wide" | "split" | "split-reverse" | "stacked";
};

export const projects: Project[] = [
  {
    slug: "hiseyeness",
    title: "HIS Eyeness",
    client: "HIS Eyeness",
    category: "Healthcare brand website",
    year: "2024–25",
    overview: "A brand website for an eye-care company, presenting its products by care area: cataract, glaucoma and external eye care.",
    responsibilities: ["Built the responsive page layouts from the UI/UX team's designs", "Implemented the hero slider with care-area tabs", "Took the site live"],
    challenge: "A technical product range had to stay approachable for patients and doctors alike, on every screen size.",
    solution: "Navigation is organised around the three care areas, and a full-width slider leads with one care area at a time.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://hiseyeness.com/",
    images: { full: "/projects/hiseyeness-full.jpg", mobile: "/projects/hiseyeness-mobile.jpg" },
    layout: "wide",
  },
  {
    slug: "gcs-technology",
    title: "GCS Technology",
    client: "GCS Technology",
    category: "Business website",
    year: "2024–25",
    overview: "A website for a Coimbatore IT sales and service company: products, trusted brands, services and quote requests.",
    responsibilities: ["Developed the homepage and product category sections", "Built the brand showcase and quote call-to-action", "Made every section responsive"],
    challenge: "A wide catalogue — desktops, laptops, printers, networking, surveillance — had to be easy to scan.",
    solution: "Clear category cards and a brand strip, with a persistent “Get a quote” action so visitors can enquire from any point.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://gcstechnology.in/",
    images: { full: "/projects/gcs-technology-full.jpg", mobile: "/projects/gcs-technology-mobile.jpg" },
    layout: "split",
  },
  {
    slug: "knc-trust",
    title: "KNC Trust",
    client: "The Kuppuswamy Naidu Charity Trust",
    category: "Non-profit website",
    year: "2024–25",
    overview: "A website for a charity trust for education and medical relief, founded in 1948 — its legacy, trustees and work.",
    responsibilities: ["Built the storytelling homepage and about sections", "Developed the trustees, health and education pages", "Implemented the donate call-to-action"],
    challenge: "Decades of history and many people had to be presented with dignity without overwhelming visitors.",
    solution: "A calm, editorial layout that tells the founder's story first, then introduces the trustees and the trust's work in sections.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://knctrust.org/",
    images: { full: "/projects/knc-trust-full.jpg", mobile: "/projects/knc-trust-mobile.jpg" },
    layout: "split-reverse",
  },
  {
    slug: "vinayak-concern",
    title: "Vinayak Concern",
    client: "Vinayak Plumbing Engineering",
    category: "Corporate website",
    year: "2024–25",
    overview: "A corporate website for a plumbing engineering and MEP contractor serving apartments, malls, industries and hospitals.",
    responsibilities: ["Developed the homepage, services and projects sections", "Built the clients and team sections", "Added a fixed enquiry tab"],
    challenge: "The company works across many building types, so the site had to show breadth without losing focus on enquiries.",
    solution: "Separate sections for services, projects, clients and team, with an always-visible enquiry tab on every page.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://vinayakconcern.com/",
    images: { full: "/projects/vinayak-concern-full.jpg", mobile: "/projects/vinayak-concern-mobile.jpg" },
    layout: "stacked",
  },
];

/** Recent work at Weone Digital (annual report, Nov 2026). No public screenshots. */
export const moreWork = [
  { name: "YI One store", type: "E-commerce · annual maintenance", stack: "Next.js · MongoDB", status: "Live" },
  { name: "Narumugai", type: "Shopify store + AI product imagery", stack: "Shopify · Liquid", status: "Live" },
  { name: "Evergreen Water Solutions", type: "Business website", stack: "WordPress", status: "Completed" },
  { name: "Western Tour and Travel", type: "Business website", stack: "Web", status: "Completed" },
  { name: "INNOUT", type: "Website — homepage delivered", stack: "Web", status: "In progress" },
  { name: "Yappan Pumps", type: "Website — homepage delivered", stack: "Web", status: "In progress" },
  { name: "Weone Digital", type: "Agency website, dashboard & CRM", stack: "In-house", status: "Ongoing" },
];

export const research = {
  title: "Body language → diagnosis",
  text: "MCA final project: an AI system that analyses patients' body language and predicts potential health conditions, using CNNs for visual features and LSTMs for movement over time.",
  stack: ["Python", "CNN", "LSTM", "Deep learning"],
};

/** Earlier client sites (logos from the previous portfolio). */
export const moreClients = [
  { name: "ARK", logo: "/clients/ark.webp" },
  { name: "Magna", logo: "/clients/magna.webp" },
  { name: "Nipro", logo: "/clients/nipro.webp" },
  { name: "Sabari Kitchen", logo: "/clients/sabari-kitchen.webp" },
  { name: "Shine Interio", logo: "/clients/shine-interio.webp" },
  { name: "Skyline", logo: "/clients/skyline.webp" },
];
