export interface Project {
  id: number;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  image: string;
  liveLink?: string;
  githubLink?: string;
  detailsLink: string;
  longDescription: string;
  challenges: string[];
  solutions: string[];
  futurePlans: string[];
  screenshots: string[];
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  platform: string;
  duration: string;
  description: string;
}

export interface ContactFormData {
  from_name: string;
  from_email: string;
  message: string;
}

export interface TechSkill {
  name: string;
  img: string;
}

export interface LearningExperience {
  title: string;
  platform: string;
  duration: string;
  description: string;
}
