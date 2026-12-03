export interface DeveloperProfile {
  name: string;
  role: string;
  subRole: string;
  location: string;
  countryCode: string;
  availability: string;
  badgeText: string;
  mainHeading: string;
  description: string;
  focusAreas: string[];
  techStack: { name: string; category: 'web' | 'mobile' | 'backend' | 'tools'; icon?: string }[];
  socials: {
    github: string;
    linkedin: string;
    email: string;
    telegram?: string;
  };
  stats: { label: string; value: string; iconName: string }[];
  profileImage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web' | 'Mobile' | 'Full-Stack' | 'Systems';
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type?: 'success' | 'info';
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database';
  description: string;
  color: string;
  badge?: string;
}

