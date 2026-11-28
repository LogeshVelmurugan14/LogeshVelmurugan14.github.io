// Content for the portfolio. Layout follows design/portfolio-design.png.
// Sources: résumé (public/resume), the 2025–26 Weone Digital annual report, and the owner's design.

export const site = {
  name: "Logesh Velmurugan",
  title: "Logesh Velmurugan · Full Stack Developer",
  description: "I'm Logesh Velmurugan, a passionate developer building modern websites, web applications and meaningful digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.netlify.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "logeshvakkaliga14@gmail.com",
  linkedin: "https://www.linkedin.com/in/logesh-velmurugan-900043296/",
  github: "https://github.com/LogeshVelmurugan14",
  resume: "/resume/Logesh-Velmurugan-Resume.pdf",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  formAccessKey: process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? "",
  onNetlify: process.env.NEXT_PUBLIC_NETLIFY === "true",
};

/** All visuals live in /public/media. Replace a file with the same name to update it. */
export const media = {
  hero: "/media/hero-character.webp",
  heroIntro: "/media/hero-intro.mp4",   // walk-in + sit, plays once
  about: "/media/about-portrait.jpg",
  heroLoop: "/media/hero-loop.mp4",     // seated idle loop (the still image shows if video cannot play)
  books: "/media/education-books.jpg",
  laptop: "/media/skills-laptop.jpg",
  devices: "/media/build-devices.jpg",
  chart: "/media/journey-chart.jpg",
  standing: "/media/character-standing.png",
  /** Optional third video for the closing section (e.g. a wave). Set to "/media/cta.mp4" once the file is in /public/media. */
  ctaVideo: "/media/closing.mp4",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "showcase", label: "Showcase" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { icon: "briefcase", value: 2, suffix: "+", decimals: 0, label: "Years Experience" },
  { icon: "trophy", value: 50, suffix: "+", decimals: 0, label: "Projects Delivered" },
  { icon: "pin", text: "Coimbatore", label: "India" },
  { icon: "rocket", value: 80, suffix: "+", decimals: 0, label: "Performance & SEO Tasks" },
] as const;

export const education = [
  { years: "Jun 2020 – May 2023", title: "Bachelor of Commerce", short: "B.Com", org: "Mother Theresa Arts and Science College, Theni", note: "Business, accounting and economics: the analytical base I bring to every client brief.", tag: "Graduated", icon: "cap" },
  { years: "Jun 2023 – May 2025", title: "Master of Computer Applications", short: "MCA", org: "Karpagam Academy of Higher Education, Coimbatore", note: "Focused on full stack web development. Final project: AI that predicts health conditions from body language (CNN + LSTM).", tag: "CGPA 8.4", icon: "code" },
  { years: "Jun – Oct 2025", title: "Java Full Stack Development", short: "Java FS", org: "ExcelR Institute, Bangalore", note: "Java, Spring Boot, SQL, frontend and backend development for end-to-end applications.", tag: "Java · Spring Boot", icon: "gear" },
];

export const tools = [
  { name: "React.js", icon: "react" }, { name: "Next.js", icon: "nextdotjs" }, { name: "Java", icon: "openjdk" },
  { name: "Spring Boot", icon: "springboot" }, { name: "MySQL", icon: "mysql" }, { name: "PHP", icon: "php" },
  { name: "WordPress", icon: "wordpress" }, { name: "Shopify", icon: "shopify" }, { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Node.js", icon: "nodedotjs" },
];

export const services = [
  "Full-Stack Web Applications", "E-commerce Platforms",
  "Shopify Stores & Custom Themes", "Business Websites",
  "WordPress Websites & Plugins", "Custom Digital Solutions",
];

// From the résumé (Nov 2026 version).
export const journey = [
  { period: "Dec 2025 – Present", title: "Web Developer", org: "WeOne Digital Pvt. Ltd." },
  { period: "Jun 2025 – Nov 2025", title: "Freelance Web Developer", org: "WeOne Digital Pvt. Ltd." },
  { period: "Dec 2024 – May 2025", title: "Web Development Intern", org: "WeOne Digital Pvt. Ltd." },
  { period: "Jun – Oct 2025", title: "Java Full Stack Certification", org: "ExcelR Institute, Bangalore" },
];

/** "Currently" strip. From the 2025–26 annual report (current work and goals). */
export const currently = [
  { k: "Building", v: "Client websites & Shopify stores at WeOne Digital" },
  { k: "Learning", v: "Advanced Next.js & TypeScript" },
  { k: "Exploring", v: "AI-assisted development with Claude" },
  { k: "Based in", v: "Coimbatore, India" },
];

/** Lines typed in the code window (real facts only). */
export const codeLines = [
  "const logesh = {",
  "  role: \"Full Stack Developer\",",
  "  company: \"WeOne Digital\",",
  "  location: \"Coimbatore, India\",",
  "  stack: [\"Next.js\", \"React\", \"Node.js\", \"PHP\", \"MongoDB\", \"MySQL\"],",
  "  cms: [\"WordPress\", \"Shopify\"],",
  "  projectsDelivered: \"50+\",",
  "  learning: \"Java Full Stack · Spring Boot\",",
  "};",
  "",
  "logesh.build(\"your next idea\"); // ✨",
];

/**
 * Service packages. `price` is optional: leave it "" to show "Custom quote".
 * Example: price: "₹15,000"
 */
export const packages = [
  { name: "Landing Page", price: "", for: "Launch a product, event or campaign fast.", items: ["One high-converting page", "Responsive on every screen", "Contact or lead form", "Speed & SEO basics"] },
  { name: "Business Website", price: "", for: "A complete site your business can grow with.", items: ["Up to 8 pages in WordPress or Next.js", "Easy content editing", "Speed & SEO optimisation", "Launch and hosting setup"], featured: true },
  { name: "E-commerce Store", price: "", for: "Sell online with a store that converts.", items: ["Shopify store & custom theme", "Product, cart and checkout setup", "Payment & shipping configuration", "Training to run your store"] },
];

/** Real client quotes only. The Testimonials section stays hidden while this is empty.
 *  Example: { quote: "…", name: "Name", role: "Founder, Company" } */
export const testimonials: { quote: string; name: string; role: string }[] = [];

/** Short notes / blog posts. The Notes section stays hidden while this is empty.
 *  Example: { title: "…", date: "2026-11-20", summary: "…", href: "https://…" } */
export const notes: { title: string; date: string; summary: string; href?: string }[] = [];
