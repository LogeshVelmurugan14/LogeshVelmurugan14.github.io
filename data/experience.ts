export type Milestone = { id: string; year: string; title: string; org: string; period: string; note: string; current?: boolean };

// From the resume (public/resume/Logesh-Velmurugan-Resume.pdf).
export const experience: Milestone[] = [
  {
    id: "bcom", year: "2020", title: "B.Com", org: "Mother Theresa Arts and Science College, Theni", period: "2020 — 2023",
    note: "Built a foundation in business, accounting and economics — and an analytical way of solving problems.",
  },
  {
    id: "mca", year: "2023", title: "Master of Computer Applications", org: "Karpagam Academy of Higher Education, Coimbatore", period: "2023 — 2025 · CGPA 8.4",
    note: "Focused on full stack web development. Final project: an AI system (CNN + LSTM) that predicts health conditions from body language.",
  },
  {
    id: "weone", year: "2024", title: "Frontend Developer", org: "Weone Digital, Coimbatore", period: "Dec 2024 — May 2025",
    note: "Worked with the UI/UX team to build responsive websites in HTML5, CSS3 and JavaScript, and took 7+ client websites live.",
  },
  {
    id: "now", year: "Now", title: "Freelance & Java Full Stack", org: "Freelance · ExcelR", period: "Ongoing",
    note: "Building websites for clients while completing ExcelR's Java Full Stack certification: Spring Boot, React, SQL and APIs.",
    current: true,
  },
];
