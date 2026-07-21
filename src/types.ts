export interface HeroContent {
  title: string;
  subtitle: string;
  availableForWork: boolean;
  portraitUrl: string;
  ctaText: string;
  secondaryCtaText: string;
}

export interface AboutValue {
  title: string;
  description: string;
}

export interface AboutTimeline {
  year: string;
  title: string;
  description: string;
}

export interface AboutContent {
  storyText: string;
  missionText: string;
  values: AboutValue[];
  timeline: AboutTimeline[];
}

export interface ExpertiseItem {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
  results: string;
  lessonsLearned: string;
  futureImprovements: string;
}

export interface ServiceItem {
  id: string;
  type: "BUILD" | "CONSULT" | "TEACH";
  title: string;
  subtitle: string;
  targetAudience: string;
  included: string[];
  outcome: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  author: string;
  readingTime: string;
  date: string;
  summary: string;
  coverUrl: string;
  tags: string[];
  content: string;
}

export interface ResearchItem {
  title: string;
  description: string;
  status: string;
}

export interface ResearchContent {
  interests: string[];
  current: ResearchItem[];
  future: ResearchItem[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  timestamp: string;
  status: "unread" | "read";
}

export interface SettingsContent {
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  socialLinks: {
    linkedin: string;
    github: string;
    facebook: string;
    whatsapp: string;
    email: string;
  };
}

export interface DatabaseContent {
  hero: HeroContent;
  about: AboutContent;
  expertise: ExpertiseItem[];
  projects: ProjectItem[];
  services: ServiceItem[];
  knowledge: ArticleItem[];
  research: ResearchContent;
  certificates: CertificateItem[];
  messages: ContactMessage[];
  settings: SettingsContent;
}
