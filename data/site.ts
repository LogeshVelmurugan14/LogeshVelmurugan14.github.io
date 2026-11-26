// Central site config. Sources: résumé (public/resume) and the 2025–26 annual performance report at Weone Digital.
export const site = {
  name: "Logesh Velmurugan",
  title: "Logesh Velmurugan — Frontend & Full Stack Developer",
  role: "Frontend & Full Stack Developer",
  currentRole: "Web Developer at Weone Digital",
  description:
    "Logesh Velmurugan is a web developer in Coimbatore building responsive websites, Shopify stores and Next.js applications for real clients at Weone Digital.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.netlify.app",
  location: "Coimbatore, India",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "logeshvakkaliga14@gmail.com",
  linkedin: "https://www.linkedin.com/in/logesh-velmurugan-1a5a54254",
  github: "https://github.com/Logesh-Velmurugan",
  resume: "/resume/Logesh-Velmurugan-Resume.pdf",
  portrait: "/images/logesh-portrait.webp",
  // Optional third-party endpoint (Formspree / Web3Forms). On Netlify the form uses Netlify Forms automatically.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  formAccessKey: process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? "",
  onNetlify: process.env.NEXT_PUBLIC_NETLIFY === "true",
};

/** Figures from the Weone Digital annual performance report, Dec 2025 – Nov 2026. */
export const facts = [
  { value: "841", unit: "h", label: "of new development in 2025–26" },
  { value: "50+", unit: "", label: "client accounts served" },
  { value: "80+", unit: "", label: "performance & SEO optimisation tasks" },
];

export const services = [
  { title: "Frontend development", text: "Responsive, accessible interfaces in HTML, CSS, JavaScript, React and Next.js." },
  { title: "Full stack web apps", text: "Next.js, Node.js and PHP applications with MySQL or MongoDB behind them." },
  { title: "WordPress websites", text: "Complete business sites, from homepage to subpages and content updates." },
  { title: "Shopify & Liquid", text: "Store development and theme work in Shopify Liquid." },
  { title: "Performance & SEO", text: "Speed and SEO optimisation, QC and maintenance of live sites." },
  { title: "AI-assisted workflows", text: "AI-supported development and AI-generated product imagery." },
];

export const languages = ["Tamil", "English", "Hindi", "Marathi", "Kannada", "Malayalam"];

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
