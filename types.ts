export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa?: string;
  gpa?: string;
  courses: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  isFeatured?: boolean;
  type?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  type: 'academic' | 'contest' | 'hackathon' | 'mun' | 'scholarship';
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  credentialUrl?: string;
}

export interface ExtracurricularItem {
  id: string;
  role?: string;
  title?: string;
  organization: string;
  duration?: string;
  description: string;
  icon?: string;
  type?: string;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}
