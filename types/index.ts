export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
}

export interface SkillGroup {
  category: string;
  icon: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  points: string[];
  tech: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  features: string[];
  challenge: string;
  outcome: string;
  tech: string[];
  gradient: [string, string];
  link?: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  start: string;
  end: string;
  detail?: string;
}

export interface CertificationItem {
  title: string;
  issuer?: string;
}

export interface AchievementItem {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface TechStackItem {
  name: string;
  icon: string;
  color: string;
}
