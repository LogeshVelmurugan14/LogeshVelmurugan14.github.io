export type Milestone = { id: string; title: string; period: string; note: string; current?: boolean };

// Dates/employers intentionally generic: add real ones here when you want them shown.
export const experience: Milestone[] = [
  { id: "intern", title: "Frontend Internship", period: "6 months", note: "Hands-on frontend work in a team setting: building and polishing interfaces." },
  { id: "freelance", title: "Freelance Development", period: "Ongoing", note: "Websites and web applications delivered directly to clients." },
  { id: "pro", title: "Professional Experience", period: "Combined 1.5+ years", note: "Across internship, freelance and professional work: 35+ live projects." },
  { id: "learning", title: "Learning Java Full Stack", period: "Now", note: "Extending into Java and Spring Boot for end-to-end applications.", current: true },
];
