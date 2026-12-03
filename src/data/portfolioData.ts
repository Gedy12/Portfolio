import { DeveloperProfile, ProjectItem, SkillItem } from '../types';
import defaultProfilePic from '../assets/images/geda_profile_new.jpg';

export const SKILLS_DATA: SkillItem[] = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    description: 'Semantic Web Structure & Accessibility',
    color: 'from-amber-500/10 to-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'HTML5',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    description: 'ES6+ Asynchronous Scripting & DOM',
    color: 'from-amber-500/10 to-teal-500/10 border-teal-500/30 text-amber-600 dark:text-amber-400',
    badge: 'ES6+',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    description: 'Declarative Interactive UI Components',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'React 19',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    description: 'Server Rendering, App Router & SSR',
    color: 'from-slate-500/10 to-teal-500/10 border-teal-500/30 text-slate-800 dark:text-slate-200',
    badge: 'Next.js 15',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap CSS',
    category: 'Frontend',
    description: 'Responsive Grid & Component Layouts',
    color: 'from-slate-500/10 to-teal-500/10 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300',
    badge: 'Bootstrap 5',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    description: 'Utility-First Styling & Custom Themes',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Tailwind v4',
  },

  // Backend
  {
    id: 'nextjs-backend',
    name: 'Next.js',
    category: 'Backend',
    description: 'API Routes, Server Actions & Full-Stack SSR',
    color: 'from-slate-500/10 to-teal-500/10 border-teal-500/30 text-slate-800 dark:text-slate-200',
    badge: 'Full-Stack',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    description: 'Event-Driven Server Runtime & REST APIs',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Node.js',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    description: 'Server-Side Web Architecture & REST',
    color: 'from-slate-500/10 to-teal-500/10 border-teal-500/30 text-slate-700 dark:text-slate-300',
    badge: 'PHP 8.2',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend',
    description: 'Elegant MVC Framework, Eloquent ORM',
    color: 'from-teal-500/10 to-amber-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Laravel 11',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    description: 'Enterprise OOP, Spring & Data Structures',
    color: 'from-amber-500/10 to-teal-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400',
    badge: 'Core & OOP',
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'Backend',
    description: '.NET Backend APIs, LINQ & OOP Architecture',
    color: 'from-slate-500/10 to-teal-500/10 border-teal-500/30 text-slate-700 dark:text-slate-300',
    badge: '.NET / C#',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Backend',
    description: 'High-Performance Systems & Algorithms',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Modern C++',
  },

  // Database
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    description: 'Relational Schema Design & SQL Queries',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'SQL',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    description: 'Advanced Relational DB, Indexing & Supabase',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Postgres',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    description: 'Document-Oriented NoSQL & Aggregations',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'NoSQL',
  },

  // Mobile
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile',
    description: 'Cross-Platform iOS & Android UI Engine',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Mobile SDK',
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Mobile',
    description: 'Strongly Typed Mobile Language',
    color: 'from-teal-500/10 to-teal-600/10 border-teal-500/30 text-teal-600 dark:text-teal-400',
    badge: 'Dart 3',
  },
];

export const INITIAL_PROFILE: DeveloperProfile = {
  name: "Geda Mulatu",
  role: "Software Engineer",
  subRole: "Software Engineering Student & Developer",
  location: "Ethiopia",
  countryCode: "ET",
  availability: "Open for Jobs & Opportunities",
  badgeText: "SOFTWARE ENGINEER",
  mainHeading: "Building software that solves real-world problems.",
  description: "Hi, I'm Geda Mulatu, a software engineering student and developer focused on building modern web and mobile applications with clean architecture, practical solutions, and thoughtful user experiences.",
  focusAreas: ["Web Development", "Mobile Development", "Full-Stack Development"],
  techStack: [
    { name: "Next.js", category: "web" },
    { name: "React", category: "web" },
    { name: "Laravel", category: "backend" },
    { name: "Flutter", category: "mobile" },
    { name: "TypeScript", category: "web" },
  ],
  socials: {
    github: "https://github.com/Gedy12",
    linkedin: "https://www.linkedin.com/in/geda-mulatu-b36470270?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "aitips68@gmail.com",
    telegram: "https://t.me/Gedy12"
  },
  stats: [
    { label: "Focus Areas", value: "Web & Mobile", iconName: "Code2" },
    { label: "Location", value: "Ethiopia 🇪🇹", iconName: "MapPin" },
    { label: "Status", value: "Available for Opportunities", iconName: "CheckCircle2" }
  ],
  profileImage: defaultProfilePic
};

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    title: "AgriConnect Ethiopia",
    category: "Full-Stack",
    description: "Digital marketplace connecting rural farmers in Ethiopia directly with urban distributors using SMS and web access.",
    tags: ["React", "TypeScript", "Laravel", "PostgreSQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Gedy12/agriconnect",
    demoUrl: "https://agriconnect-demo.example.com",
    featured: true
  },
  {
    id: "p2",
    title: "Gebeta Mobile Wallet UI",
    category: "Mobile",
    description: "Cross-platform mobile wallet application with real-time transaction history, QR payments, and biometrics authentication.",
    tags: ["Flutter", "Dart", "Firebase", "State Management"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Gedy12/gebeta-mobile-wallet",
    demoUrl: "https://github.com/Gedy12/gebeta-mobile-wallet",
    featured: true
  },
  {
    id: "p3",
    title: "EduLearn LMS Platform",
    category: "Web",
    description: "Interactive learning management system featuring live video lectures, quiz modules, and student progress tracking.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Gedy12/edulearn-lms",
    demoUrl: "https://edulearn-demo.example.com",
    featured: true
  }
];

export const CODE_SNIPPET = `// Geda Mulatu — Developer Profile
interface Developer {
  name: string;
  role: string;
  location: string;
  passions: string[];
  status: string;
}

const geda: Developer = {
  name: "Geda Mulatu",
  role: "Software Engineer",
  location: "Ethiopia 🇪🇹",
  passions: [
    "Building web & mobile solutions that solve real-world problems",
    "Clean architecture & maintainable software development",
    "Continuous learning across full-stack engineering"
  ],
  status: "Ready for engineering opportunities & client projects"
};

console.log(\`Hello World! Welcome to \${geda.name}'s portfolio.\`);
`;
