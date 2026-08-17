import type { ProjectEntry } from "@/types/portfolio";

export const projects: ProjectEntry[] = [
  {
    id: "traxi-business",
    titleKey: "traxiBusiness",
    descriptionKey: "traxiBusiness",
    stack: ["Next.js", "React", "Redux", "Material UI", "TypeScript"],
    companyKey: "traxi.company",
  },
  {
    id: "kodemia-portal",
    titleKey: "kodemiaPortal",
    descriptionKey: "kodemiaPortal",
    stack: ["Next.js", "React", "Tailwind", "React Query", "Playwright"],
    companyKey: "kodemia.company",
  },
  {
    id: "ocho-backoffice",
    titleKey: "ochoBackoffice",
    descriptionKey: "ochoBackoffice",
    stack: ["React", "TypeScript", "Styled Components", "Cypress"],
    companyKey: "ocho.company",
  },
  {
    id: "neo-graphql-api",
    titleKey: "neoGraphql",
    descriptionKey: "neoGraphql",
    stack: ["Node.js", "GraphQL", "MongoDB", "Sanity CMS"],
    companyKey: "neoEducate.company",
  },
];
