export type Entry = { id: string; period: string; title: string; org: string; place?: string; points: string[]; tags?: string[]; current?: boolean };

// Work: résumé (Dec 2024 – May 2025) and the annual performance report (Dec 2025 – Nov 2026).
export const work: Entry[] = [
  {
    id: "weone-webdev", period: "Dec 2025 — Present", title: "Web Developer", org: "Weone Digital", place: "Coimbatore", current: true,
    points: [
      "841 hours of new development across 50+ client accounts — homepages, subpages, product pages and complete websites.",
      "Shopify development for Narumugai, and annual maintenance of the YI One store (Next.js + MongoDB).",
      "Owns Weone Digital's own website, works and pricing pages, internal dashboard and CRM improvements.",
      "80+ performance and SEO optimisation tasks, plus corrections and QC on live client sites.",
    ],
    tags: ["WordPress", "Shopify", "Next.js", "MongoDB", "PHP", "SEO"],
  },
  {
    id: "weone-frontend", period: "Dec 2024 — May 2025", title: "Frontend Developer", org: "Weone Digital", place: "Coimbatore",
    points: [
      "Worked with the UI/UX team to turn designs into responsive websites in HTML5, CSS3 and JavaScript.",
      "Took 7+ client websites live, including HIS Eyeness, GCS Technology, KNC Trust and Vinayak Concern.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
];

export const education: Entry[] = [
  { id: "excelr", period: "In progress", title: "Java Full Stack Development", org: "ExcelR", place: "Bangalore", points: ["Certification covering Java, Spring Boot, React, SQL and APIs."], current: true },
  { id: "mca", period: "2023 — 2025", title: "Master of Computer Applications · CGPA 8.4", org: "Karpagam Academy of Higher Education", place: "Coimbatore", points: ["Focus on full stack web development. Final project: AI that predicts health conditions from body language (CNN + LSTM)."] },
  { id: "bcom", period: "2020 — 2023", title: "Bachelor of Commerce", org: "Mother Theresa Arts and Science College", place: "Theni", points: ["Foundation in business, accounting and economics."] },
];
