import type { CertificationEntry, EducationEntry } from "@/types/portfolio";

export const education: EducationEntry[] = [
  {
    id: "esime",
    degreeKey: "esime.degree",
    institutionKey: "esime.institution",
    period: "2008 — 2014",
  },
];

export const certifications: CertificationEntry[] = [
  { id: "kodemia-bootcamp", labelKey: "kodemiaBootcamp" },
  { id: "scrum", labelKey: "scrum" },
  { id: "ibm-cloud", labelKey: "ibmCloud" },
];
