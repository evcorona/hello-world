import type { SkillCategory } from "@/types/portfolio";

export const skills: SkillCategory[] = [
  {
    id: "frontend",
    labelKey: "categories.frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "Tailwind",
      "Material UI",
      "Styled Components",
      "React Query",
      "React Hook Form",
    ],
  },
  {
    id: "testing",
    labelKey: "categories.testing",
    items: ["Cypress", "Jest", "Playwright"],
  },
  {
    id: "tools",
    labelKey: "categories.tools",
    items: ["Figma", "Git", "GitHub", "CodeClimate", "Sentry"],
  },
  {
    id: "cloud",
    labelKey: "categories.cloud",
    items: ["Vercel", "Netlify", "AWS", "IBM Cloud"],
  },
];
