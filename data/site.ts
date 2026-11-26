// Central site config. Edit values here; nothing else needs touching for basic content changes.
export const site = {
  name: "Logesh Velmurugan",
  title: "Logesh Velmurugan — Developer Portfolio",
  role: "Web Developer",
  description:
    "Logesh Velmurugan is a web developer from Coimbatore designing and building modern websites, interactive applications and meaningful digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.netlify.app",
  location: "Coimbatore, India",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "logeshvakkaliga14@gmail.com",
  linkedin: "https://www.linkedin.com/in/logesh-velmurugan-1a5a54254",
  github: "https://github.com/Logesh-Velmurugan",
  resume: "/resume/Logesh-Velmurugan-Resume.pdf",
  portrait: "/images/logesh-portrait.webp",
  // Real endpoint (Formspree / Web3Forms ...). See README.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  formAccessKey: process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? "", // only used by Web3Forms
};

export const stats = [
  { value: "1.5+", label: "Years building for the web" },
  { value: "35+", label: "Live projects" },
  { value: "MCA", label: "Computer Applications" },
];

export const services = [
  { title: "Frontend Development", text: "Responsive, interactive interfaces in HTML, CSS, JavaScript and React." },
  { title: "Backend Development", text: "Secure server-side logic and database integration." },
  { title: "Full Stack Development", text: "End-to-end delivery, from the first screen to the database." },
  { title: "Website Optimisation", text: "Faster load times, better accessibility and stronger search visibility." },
];

export const languages = ["Tamil", "English", "Hindi", "Marathi", "Kannada", "Malayalam"];
