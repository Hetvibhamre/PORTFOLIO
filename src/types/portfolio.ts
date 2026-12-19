export type AccentTone = 'violet' | 'blue' | 'cyan' | 'indigo';

export interface NavItem {
  id: string;
  label: string;
}

export interface ExpertiseArea {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: AccentTone;
  skills: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: AccentTone;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle?: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  image: string;
  imageAlt: string;
  accent: AccentTone;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  logo?: string;
  logoAlt?: string;
  accent: AccentTone;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  type: 'Certification' | 'Workshop' | 'Badge' | 'Hackathon';
  accent: AccentTone;
}
