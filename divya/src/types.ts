export interface Stop {
  id: string;
  label: string;
  description: string;
}

export interface EducationItem {
  year: string;
  title: string;
  institution: string;
  gpa?: string;
  description: string;
  overview?: string;
  responsibilities?: string[];
  technologies?: string[];
  skillsGained?: string[];
  learningOutcomes?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'frontend' | 'design' | 'mobile' | 'ml';
  link?: string;
  overview?: string;
  objective?: string;
  features?: string[];
  designProcess?: string[];
  challenges?: string[];
  outcome?: string;
  workflow?: string[];
}

export interface SkillItem {
  name: string;
  pct: number;
  blurb: string;
  category: string;
}

export interface AchievementItem {
  emoji: string;
  title: string;
  source: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href?: string;
}
