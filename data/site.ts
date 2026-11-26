// Central site config. Edit values here; nothing else needs touching for basic content changes.
export const site = {
  name: "Logesh Velmurugan",
  title: "Logesh Velmurugan — Developer Portfolio",
  description:
    "Logesh Velmurugan is a web developer from Coimbatore building modern websites, interactive applications and meaningful digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.netlify.app",
  location: "Coimbatore, India",
  // PLACEHOLDER: replace with your real public email (or set NEXT_PUBLIC_CONTACT_EMAIL).
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "your-email@example.com",
  linkedin: "https://www.linkedin.com/in/logesh-velmurugan-1a5a54254",
  github: "https://github.com/Logesh-Velmurugan",
  // Put your PDF at /public/resume/Logesh-Velmurugan-Resume.pdf
  resume: "/resume/Logesh-Velmurugan-Resume.pdf",
  // Real endpoint (Formspree / Web3Forms / Netlify function ...). See README.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  formAccessKey: process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? "", // only used by Web3Forms
};

export const stats = [
  { value: "1.5+", label: "Years combined experience" },
  { value: "35+", label: "Live projects" },
  { value: "B.Com · MCA", label: "Education" },
];
