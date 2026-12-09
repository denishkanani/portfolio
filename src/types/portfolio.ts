export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string;
  language: string;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  htmlUrl: string;
  homepageUrl: string;
  fork: boolean;
}

export interface EducationSemester {
  semester: string;
  status: string;
}

export interface EducationStage {
  id: string;
  stage: string;
  title: string;
  institution: string;
  scoreLabel: string;
  scoreValue: string;
  status: string;
  semesters?: {
    yearLabel: string;
    items: EducationSemester[];
  }[];
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface CapabilityColumn {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLinks {
  email: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  instagram: string;
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  githubUsername: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutHeadline: string;
  aboutBio: string[];
  metrics: MetricItem[];
  capabilities: CapabilityColumn[];
  education: EducationStage[];
  socials: SocialLinks;
}
