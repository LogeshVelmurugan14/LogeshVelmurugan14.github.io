export type SkillGroup = { id: string; title: string; items: string[] };

// No percentages on purpose: they would be invented numbers.
export const skillGroups: SkillGroup[] = [
  { id: "frontend", title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js"] },
  { id: "backend", title: "Backend", items: ["PHP", "Node.js", "Java", "Spring Boot"] },
  { id: "cms", title: "CMS & E-commerce", items: ["WordPress", "Shopify", "Shopify Liquid"] },
  { id: "database", title: "Database", items: ["MySQL"] },
];
