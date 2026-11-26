export type SkillGroup = { id: string; title: string; note: string; items: string[] };

// No proficiency percentages on purpose. Sources: résumé, annual report, existing projects.
export const skillGroups: SkillGroup[] = [
  { id: "frontend", title: "Frontend", note: "Interfaces that work on every screen.", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js"] },
  { id: "backend", title: "Backend", note: "Server logic and APIs behind the interface.", items: ["PHP", "Node.js", "Java", "Spring Boot", "REST APIs"] },
  { id: "cms", title: "CMS & E-commerce", note: "Sites clients can run themselves.", items: ["WordPress", "Shopify", "Liquid"] },
  { id: "database", title: "Database", note: "Relational and document data.", items: ["MySQL", "SQL", "MongoDB"] },
  { id: "tools", title: "Tools & Cloud", note: "Version control, hosting and local stacks.", items: ["Git", "GitHub", "AWS", "XAMPP"] },
  { id: "ai", title: "AI", note: "Used in daily development and content work.", items: ["Claude", "AI prompting", "AI image generation"] },
];
