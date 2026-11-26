// Real client work. Screenshots in /public/projects were captured from the live sites.
// To add a project: add an object below and drop `<slug>-desktop.jpg` / `<slug>-mobile.jpg` into /public/projects.
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  role: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Paths under /public. Omit for projects without a public site. */
  images?: { desktop?: string; mobile?: string };
};

export const projects: Project[] = [
  {
    slug: "hiseyeness",
    title: "HIS Eyeness",
    client: "HIS Eyeness",
    category: "Healthcare brand website",
    summary: "Product website for an eye-care brand, organised around cataract, glaucoma and external eye care.",
    description:
      "A brand website that presents the company's eye-care range by care area. A full-width hero slider leads into product categories, company information and contact routes, with layouts that adapt from desktop to mobile.",
    highlights: ["Care-area navigation for cataract, glaucoma and external eye care", "Full-width hero slider with category tabs", "Responsive layout from desktop to mobile"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend development",
    liveUrl: "https://hiseyeness.com/",
    images: { desktop: "/projects/hiseyeness-desktop.jpg", mobile: "/projects/hiseyeness-mobile.jpg" },
  },
  {
    slug: "gcs-technology",
    title: "GCS Technology",
    client: "GCS Technology",
    category: "Business website",
    summary: "Website for an IT accessories sales and service company — a one-stop destination for hardware.",
    description:
      "A business website for an IT accessories supplier. Product categories, brands and services are one click from the hero, and a persistent “Get a quote” call to action turns visitors into enquiries.",
    highlights: ["Product and brand catalogue structure", "Quote-focused call to action", "Mobile-friendly navigation"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend development",
    liveUrl: "https://gcstechnology.in/",
    images: { desktop: "/projects/gcs-technology-desktop.jpg", mobile: "/projects/gcs-technology-mobile.jpg" },
  },
  {
    slug: "knc-trust",
    title: "KNC Trust",
    client: "The Kuppuswamy Naidu Charity Trust",
    category: "Non-profit website",
    summary: "Website for a charity trust for education and medical relief, with its legacy, trustees and donations.",
    description:
      "A website for a long-standing charity trust. It tells the founder's story and the trust's work in health and education, introduces the trustees, and makes donating a clear next step.",
    highlights: ["Legacy storytelling in the hero", "Health, education and trustee sections", "Prominent donate action"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend development",
    liveUrl: "https://knctrust.org/",
    images: { desktop: "/projects/knc-trust-desktop.jpg", mobile: "/projects/knc-trust-mobile.jpg" },
  },
  {
    slug: "vinayak-concern",
    title: "Vinayak Concern",
    client: "Vinayak Plumbing Engineering",
    category: "Corporate website",
    summary: "Corporate website for a plumbing engineering and MEP contractor in Coimbatore.",
    description:
      "A corporate website for an MEP and plumbing contractor. Services, completed projects, clients and the team are each given their own section, with a fixed enquiry tab so a lead is always one click away.",
    highlights: ["Services, projects, clients and team sections", "Always-visible enquiry tab", "Responsive hero slider"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend development",
    liveUrl: "https://vinayakconcern.com/",
    images: { desktop: "/projects/vinayak-concern-desktop.jpg", mobile: "/projects/vinayak-concern-mobile.jpg" },
  },
  {
    slug: "body-language-ai",
    title: "Body Language → Diagnosis",
    client: "MCA final project",
    category: "AI research project",
    summary: "An AI system that analyses a patient's body language to predict potential health conditions.",
    description:
      "My MCA final-year project. Deep-learning models analyse patients' body language and predict potential health conditions: CNNs extract visual features and LSTMs model how movement changes over time.",
    highlights: ["CNN visual feature extraction", "LSTM sequence modelling of movement", "Academic project — no public demo"],
    stack: ["Python", "CNN", "LSTM", "Deep Learning"],
    role: "Research & development",
  },
];

/** More client sites I built or contributed to (logos from my previous portfolio). */
export const moreClients = [
  { name: "ARK", logo: "/clients/ark.webp" },
  { name: "Magna", logo: "/clients/magna.webp" },
  { name: "Nipro", logo: "/clients/nipro.webp" },
  { name: "Sabari Kitchen", logo: "/clients/sabari-kitchen.webp" },
  { name: "Shine Interio", logo: "/clients/shine-interio.webp" },
  { name: "Skyline", logo: "/clients/skyline.webp" },
];

/** Projects that have screenshots (used by the 3D display). */
export const showcase = projects.filter((p) => p.images?.desktop);
