export interface ProfileLinks {
  email: string;
  linkedin: string;
  github: string;
  phone: string;
}

export interface ExperienceEntry {
  id: string;
  companyKey: string;
  roleKey: string;
  period: string;
  stack: string[];
}

export interface ProjectEntry {
  id: string;
  titleKey: string;
  descriptionKey: string;
  stack: string[];
  companyKey?: string;
}

export interface SkillCategory {
  id: string;
  labelKey: string;
  items: string[];
}

export interface EducationEntry {
  id: string;
  degreeKey: string;
  institutionKey: string;
  period: string;
}

export interface CertificationEntry {
  id: string;
  labelKey: string;
}
