// Featured client work. Every site below carries a "weonedigital" credit in its own HTML (checked 2026-11-27);
// stacks were read from each live page's source. Screenshots in /public/projects were captured from the live sites.
// Add a project: add an object, then drop <slug>-full.jpg (1440 wide; any height) and <slug>-mobile.jpg (390×844) into /public/projects.
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  overview: string;
  responsibilities: string[];
  challenge: string;
  solution: string;
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
  images: { full: string; mobile: string };
};

const php = ["PHP", "HTML5", "CSS3", "JavaScript", "Bootstrap", "jQuery", "Swiper"];

export const projects: Project[] = [
  {
    slug: "hiseyeness", title: "HIS Eyeness", client: "HIS Eyeness", category: "Healthcare brand",
    overview: "Brand website for an eye-care company, presenting its products by care area: cataract, glaucoma and external eye care.",
    responsibilities: ["Responsive page layouts from the UI/UX team's designs", "Hero slider with care-area tabs", "Launch on the live domain"],
    challenge: "A technical product range had to stay approachable for patients and doctors alike.",
    solution: "Navigation built around the three care areas, with a full-width slider that leads with one area at a time.",
    stack: [...php, "GSAP"], liveUrl: "https://hiseyeness.com/",
    images: { full: "/projects/hiseyeness-full.jpg", mobile: "/projects/hiseyeness-mobile.jpg" },
  },
  {
    slug: "gentech-lifts", title: "Gentech Lifts", client: "Gentech Lifts", category: "Engineering company",
    overview: "Website for an elevator and lift company: home, hospital, commercial and goods lifts, personalisation options and mechanisms.",
    responsibilities: ["Homepage and product sections", "Personalise-your-lift and mechanism pages", "Responsive build and launch"],
    challenge: "Very different lift types, from home elevators to goods lifts, had to sit under one clear structure.",
    solution: "Separate sections for elevators, personalisation and mechanisms, with a persistent contact action.",
    stack: ["PHP", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Swiper", "GSAP"], liveUrl: "https://gentechlifts.com/",
    images: { full: "/projects/gentech-lifts-full.jpg", mobile: "/projects/gentech-lifts-mobile.jpg" },
  },
  {
    slug: "gcs-technology", title: "GCS Technology", client: "GCS Technology", category: "IT sales & service",
    overview: "Website for a Coimbatore laptop and computer service centre: products, trusted brands, services and quote requests.",
    responsibilities: ["Homepage, product categories and brand showcase", "Quote call-to-action across the site", "Responsive build"],
    challenge: "A wide catalogue (desktops, laptops, printers, networking, surveillance) had to be easy to scan.",
    solution: "Category cards and a brand strip, with a “Get a quote” action reachable from any point of the page.",
    stack: php, liveUrl: "https://gcstechnology.in/",
    images: { full: "/projects/gcs-technology-full.jpg", mobile: "/projects/gcs-technology-mobile.jpg" },
  },
  {
    slug: "sri-ranga-packs", title: "Sri Ranga Packs", client: "Sri Ranga Packs", category: "Manufacturing · WordPress",
    overview: "WordPress website for a packaging manufacturer: PVC and PP woven bags, the industries they serve, and a quote basket.",
    responsibilities: ["WordPress pages for product ranges and applications", "Industry and product sections", "Quote and enquiry flow"],
    challenge: "Many bag types for many industries had to be found quickly by buyers who know what they need.",
    solution: "Products grouped by bag type and by industry, with a quote basket so buyers can request several products at once.",
    stack: ["WordPress", "PHP", "jQuery", "Swiper"], liveUrl: "https://srirangapacks.com/",
    images: { full: "/projects/sri-ranga-packs-full.jpg", mobile: "/projects/sri-ranga-packs-mobile.jpg" },
  },
  {
    slug: "vinayak-concern", title: "Vinayak Concern", client: "Vinayak Plumbing Engineering", category: "MEP contractor",
    overview: "Corporate website for a plumbing engineering and MEP contractor serving apartments, malls, industries and hospitals.",
    responsibilities: ["Homepage, services and projects sections", "Clients and team sections", "Fixed enquiry tab"],
    challenge: "The company works across many building types; the site had to show that breadth without losing focus on enquiries.",
    solution: "Separate sections for services, projects, clients and team, with an enquiry tab visible on every page.",
    stack: [...php, "GSAP"], liveUrl: "https://vinayakconcern.com/",
    images: { full: "/projects/vinayak-concern-full.jpg", mobile: "/projects/vinayak-concern-mobile.jpg" },
  },
  {
    slug: "knc-trust", title: "KNC Trust", client: "The Kuppuswamy Naidu Charity Trust", category: "Non-profit",
    overview: "Website for a charity trust for education and medical relief, registered in 1948: its founder's legacy, trustees and work.",
    responsibilities: ["Storytelling homepage and about sections", "Trustees, health and education pages", "Donate call-to-action"],
    challenge: "Decades of history and many people had to be presented with dignity without overwhelming visitors.",
    solution: "A calm layout that tells the founder's story first, then introduces the trustees and the trust's work.",
    stack: [...php, "GSAP"], liveUrl: "https://knctrust.org/",
    images: { full: "/projects/knc-trust-full.jpg", mobile: "/projects/knc-trust-mobile.jpg" },
  },
];

/** Recent work at Weone Digital (annual report, Nov 2026). No public screenshots. */
export const moreWork = [
  { name: "YI One store", type: "E-commerce, annual maintenance", stack: "Next.js, MongoDB" },
  { name: "Narumugai", type: "Shopify store and AI product imagery", stack: "Shopify, Liquid" },
  { name: "Evergreen Water Solutions", type: "Business website", stack: "WordPress" },
  { name: "Western Tour and Travel", type: "Business website", stack: "Web" },
  { name: "INNOUT · Yappan Pumps", type: "Homepages delivered", stack: "Web" },
  { name: "Weone Digital", type: "Agency website, dashboard and CRM", stack: "In-house" },
];

/** Short label under a card title, e.g. "WordPress" or "PHP · GSAP". */
export const cardTag = (p: Project) => (p.stack.includes("WordPress") ? "WordPress" : `PHP · ${p.stack.includes("GSAP") ? "GSAP" : "Bootstrap"}`);

/** Design rows: "Worked On" and "My Featured Projects". */
export const workedOn = projects.slice(0, 3);
export const featured = projects.slice(3, 6);
