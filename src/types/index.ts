export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  type: string;
  description: string[];
  skills: string[];
  badgeColor?: string;
  logoText?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreLabel: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  type: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  outcomes?: string[];
  role: string;
  period: string;
}

export interface SkillItem {
  name: string;
  category: 'technical' | 'professional';
  proficiency: number;
  iconName: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  date?: string;
  badge: string;
  description: string;
  skills: string[];
  credentialId?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  location?: string;
  date: string;
  description: string;
  tag: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Internship' | 'Events' | 'Startup Meetups' | 'Summits' | 'Certificates' | 'Mentoring Sessions';
  image: string;
  date: string;
  description: string;
  location?: string;
}
