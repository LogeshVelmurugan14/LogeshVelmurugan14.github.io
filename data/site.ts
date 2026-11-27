// Content for the portfolio. Layout follows design/portfolio-design.png.
// Sources: résumé (public/resume), the 2025–26 Weone Digital annual report, and the owner's design.

export const site = {
  name: "Logesh Velmurugan",
  title: "Logesh Velmurugan · Full Stack Developer",
  description: "I'm Logesh Velmurugan, a passionate developer building modern websites, web applications and meaningful digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.netlify.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "logeshvakkaliga14@gmail.com",
  linkedin: "https://www.linkedin.com/in/logesh-velmurugan-1a5a54254",
  github: "https://github.com/Logesh-Velmurugan",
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
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { icon: "briefcase", value: 1.5, suffix: "+", decimals: 1, label: "Years Experience" },
  { icon: "trophy", value: 35, suffix: "+", decimals: 0, label: "Projects Delivered" },
  { icon: "pin", text: "Coimbatore", label: "India" },
] as const;

export const education = [
  { title: "Bachelor of Commerce (B.Com)", detail: "Mother Theresa Arts and Science College, Theni · 2020 – 2023" },
  { title: "Master of Computer Applications (MCA)", detail: "Karpagam Academy of Higher Education, Coimbatore · 2023 – 2025 · CGPA 8.4" },
  { title: "Java Full Stack Development", detail: "ExcelR, Bangalore · certification" },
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

// Résumé (Dec 2024 – May 2025) + annual report (Dec 2025 – present) + ExcelR certification.
export const journey = [
  { period: "Dec 2025 – Present", title: "Web Developer", org: "WeOne Digital Pvt. Ltd." },
  { period: "Dec 2024 – May 2025", title: "Frontend Developer", org: "WeOne Digital Pvt. Ltd." },
  { period: "Certification", title: "Java Full Stack Development", org: "ExcelR, Bangalore" },
];
