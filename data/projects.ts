// ─────────────────────────────────────────────────────────────
// ALL ENTRIES BELOW ARE PLACEHOLDERS. No real client, URL or result is claimed.
// Replace each object with a real project; set `placeholder: false` when done.
// ─────────────────────────────────────────────────────────────
export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  summary: string;
  description: string;
  stack: string[];
  role: string;
  liveUrl?: string;
  repoUrl?: string;
  device: "desktop" | "phone" | "both";
  placeholder: boolean;
};

const ph = (n: number, category: string, stack: string[], device: Project["device"]): Project => ({
  slug: `project-${n}`,
  title: `Project ${String(n).padStart(2, "0")} — Placeholder`,
  category,
  summary: "Placeholder summary. Replace with one honest sentence about this project.",
  description:
    "PLACEHOLDER: describe the problem, what you built, and the outcome. Add real links via liveUrl / repoUrl in data/projects.ts.",
  stack,
  role: "Your role (placeholder)",
  device,
  placeholder: true,
});

export const projects: Project[] = [
  ph(1, "Web Application", ["Next.js", "React.js", "MySQL"], "both"),
  ph(2, "E-commerce", ["Shopify", "Shopify Liquid"], "both"),
  ph(3, "Business Website", ["WordPress", "PHP"], "desktop"),
  ph(4, "Interactive Site", ["JavaScript", "CSS3"], "desktop"),
  ph(5, "Backend Service", ["Node.js", "MySQL"], "phone"),
  ph(6, "Full Stack App", ["Java", "Spring Boot", "MySQL"], "both"),
];
