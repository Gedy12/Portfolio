import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SkillsSectionProps {
  onShowToast?: (title: string, message?: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

interface SkillProgress {
  name: string;
  percentage: number;
}

interface SkillCardItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Tools';
  iconType: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  description: string;
}

// Technical & Professional skills progress metrics
const TECHNICAL_SKILLS: SkillProgress[] = [
  { name: 'HTML5 & CSS3', percentage: 95 },
  { name: 'JavaScript & TypeScript', percentage: 90 },
  { name: 'React.js Architecture', percentage: 88 },
  { name: 'Node.js & Express', percentage: 82 },
  { name: 'PHP & Laravel Framework', percentage: 85 },
  { name: 'Flutter & Dart Mobile', percentage: 80 },
];

const PROFESSIONAL_SKILLS: SkillProgress[] = [
  { name: 'Communication & Collaboration', percentage: 92 },
  { name: 'Teamwork & Mentorship', percentage: 88 },
  { name: 'Problem Solving & Logic', percentage: 95 },
  { name: 'UI/UX Design Sensitivity', percentage: 82 },
  { name: 'Software Architecture & Clean Code', percentage: 88 },
  { name: 'Adaptability & Continuous Learning', percentage: 94 },
];

// Expanded Skill Cards with prominent brand icons and categorization
const SKILL_CARDS_LIST: SkillCardItem[] = [
  { id: 'react', name: 'React.js', category: 'Frontend', iconType: 'react', level: 'Expert', description: 'Component Architecture, Custom Hooks, Context & SPA Performance' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', iconType: 'javascript', level: 'Expert', description: 'ES6+ Syntax, Async Patterns, Promises & Event Loop Mechanics' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', iconType: 'typescript', level: 'Advanced', description: 'Strict Type System, Interfaces, Generics & Type-Safe Codebases' },
  { id: 'html5', name: 'HTML5', category: 'Frontend', iconType: 'html5', level: 'Expert', description: 'Semantic Layouts, Web Accessibility (a11y) & Cross-Browser Standards' },
  { id: 'css3', name: 'CSS3', category: 'Frontend', iconType: 'css3', level: 'Expert', description: 'Modern Flexbox, Grid Systems, Keyframe Animations & Media Queries' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', iconType: 'tailwind', level: 'Expert', description: 'Utility-First Styling, Custom Theme Tokens & Responsive Layouts' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', iconType: 'nodejs', level: 'Advanced', description: 'Express Server Routes, RESTful APIs & Server-Side JavaScript' },
  { id: 'php', name: 'PHP', category: 'Backend', iconType: 'php', level: 'Advanced', description: 'Server-Side Controllers, Session Logic & Database Interactions' },
  { id: 'laravel', name: 'Laravel', category: 'Backend', iconType: 'laravel', level: 'Advanced', description: 'Eloquent ORM, Blade Engines, Middleware & RESTful Backend Pipelines' },
  { id: 'flutter', name: 'Flutter', category: 'Mobile', iconType: 'flutter', level: 'Advanced', description: 'Cross-Platform Mobile UI, Reactive Widgets & Native Device Performance' },
  { id: 'dart', name: 'Dart', category: 'Mobile', iconType: 'dart', level: 'Advanced', description: 'Object-Oriented Programming, Async Streams & State Management' },
  { id: 'mongodb', name: 'MongoDB', category: 'Database', iconType: 'mongodb', level: 'Proficient', description: 'NoSQL Document Schemas, Aggregations & Database Indexing' },
  { id: 'git', name: 'Git', category: 'Tools', iconType: 'git', level: 'Expert', description: 'Distributed Version Control, Branch Strategies & GitHub Workflows' },
  { id: 'npm', name: 'npm', category: 'Tools', iconType: 'npm', level: 'Expert', description: 'Dependency Management, Monorepo Scripts & Package Publishing' },
  { id: 'sass', name: 'Sass / SCSS', category: 'Frontend', iconType: 'sass', level: 'Advanced', description: 'Nested Rules, Mixins, Variables & Modular Architecture' },
  { id: 'figma', name: 'Figma', category: 'Tools', iconType: 'figma', level: 'Proficient', description: 'UI/UX Interface Prototyping, Component Libraries & Design Tokens' },
  { id: 'vscode', name: 'VS Code', category: 'Tools', iconType: 'vscode', level: 'Expert', description: 'Primary IDE, Debugging Configurations & Power Extensions' },
  { id: 'linux', name: 'Linux', category: 'Tools', iconType: 'linux', level: 'Proficient', description: 'Unix Shell Scripting, Terminal Commands & Deployment Environments' },
];

// High quality authentic brand SVG icons
const ToolBrandIcon: React.FC<{ type: string; className?: string }> = ({ type, className = "w-8 h-8" }) => {
  switch (type) {
    case 'html5':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#E34F26' }}>
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm15.57 6.03H6.81l.24 2.76h9.75l-.54 6.03-4.29 1.17-4.29-1.17-.27-3.03H4.71l.48 5.73 6.81 1.89 6.78-1.89 1.02-11.49H17.07z" />
        </svg>
      );
    case 'css3':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#1572B6' }}>
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm15.57 6.03H6.81l.24 2.76h9.75l-.54 6.03-4.29 1.17-4.29-1.17-.27-3.03H4.71l.48 5.73 6.81 1.89 6.78-1.89 1.02-11.49H17.07z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#F7DF1E' }}>
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-.828-.356-.312-.461-.637-.461-1.033 0-.68.513-1.18 1.344-1.18.784 0 1.28.32 1.58.911.238.458.283.568.828.361.503-.182.356-.12.637-.585-.357-.611-.848-1.162-1.553-1.488-.737-.32-1.897-.378-2.732-.014-1.01.442-1.745 1.4-1.745 2.58 0 1.09.585 1.94 1.745 2.45 1.109.489 2.122.753 2.502 1.05.474.37.607.788.607 1.259 0 .93-.763 1.57-1.872 1.57-1.289 0-1.956-.639-2.296-1.549-.158-.415-.178-.442-.741-.29-.444.119-.344.08-.553.535.39.87.971 1.521 1.83 1.862.83.33 2.13.31 3.01.03 1.21-.38 2.05-1.39 2.05-2.783zm-8.204-1.056c0 .87-.197 1.39-.738 1.77-.584.39-1.482.43-2.282.16-.621-.21-1.031-.62-1.291-1.28-.158-.42-.148-.48-.689-.31-.482.15-.353.1-.532.55.33.91 1.03 1.63 2.02 1.93.98.29 2.35.18 3.19-.34.92-.58 1.35-1.56 1.35-3.21V9.22h-1.03v7.999z" />
        </svg>
      );
    case 'typescript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#3178C6' }}>
          <path d="M1.5 0h21A1.5 1.5 0 0 1 24 1.5v21a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 22.5v-21A1.5 1.5 0 0 1 1.5 0zM12 11.5h-3v8.5H6.5v-8.5h-3V9H12v2.5zm10.5 3.3c0-2.8-2.2-3.8-5.2-4.2l-.7-.1c-1.3-.2-1.9-.6-1.9-1.2 0-.7.7-1.1 1.8-1.1 1.3 0 2.4.5 3.2 1.3l1.8-1.9c-1.3-1.3-3-1.9-5-1.9-2.8 0-4.8 1.5-4.8 3.8 0 2.5 1.8 3.5 4.6 3.9l.7.1c1.5.2 2.3.7 2.3 1.4 0 .8-.8 1.3-2.1 1.3-1.6 0-3.1-.7-4.1-2.1l-1.9 1.9c1.4 1.8 3.6 2.7 6 2.7 3.3 0 5.3-1.6 5.3-3.9z" />
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: '#61DAFB' }}>
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#06B6D4' }}>
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#5FA04E' }}>
          <path d="M12 1.5l10.39 6v12L12 25.5l-10.39-6v-12L12 1.5zm0 2.31L3.5 8.71v9.58l8.5 4.91 8.5-4.91V8.71L12 3.81zm-1.5 6.19h3v1.5h-3V10zm0 3h3v3.5h-3V13z" />
        </svg>
      );
    case 'php':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#777BB4' }}>
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm-5.5 15.5H5.2l.8-4.2h1.3c.9 0 1.5.2 1.8.6.3.4.4 1 .2 1.7-.2 1.2-.8 1.9-2.6 1.9zm5.3 0h-1.3l1.5-7.8h1.3l-.5 2.6h1.2c.9 0 1.5.2 1.8.6.3.4.4 1 .2 1.7-.2 1.2-.8 2.9-2.7 2.9h-1.5zm6.8 0h-1.3l.8-4.2h1.3c.9 0 1.5.2 1.8.6.3.4.4 1 .2 1.7-.3 1.2-.9 1.9-2.8 1.9z" />
        </svg>
      );
    case 'laravel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#FF2D20' }}>
          <path d="M7.05 3.62L12 6.47l4.95-2.85L12 .77 7.05 3.62zM12 8.37L7.05 5.52v5.7L12 14.07l4.95-2.85v-5.7L12 8.37zm-6.12.35L1 6.02v11.96l4.88 2.81V8.72zm12.24 0v12.07l4.88-2.81V6.02l-4.88 2.7zm-1.17 7.21L12 18.78l-4.95-2.85v3.62L12 22.4l4.95-2.85v-3.62z" />
        </svg>
      );
    case 'flutter':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#02569B' }}>
          <path d="M14.314 0L2.3 12 6 15.7 21.686 0h-7.372zm0 10.372L8.628 16.057 14.314 21.743h7.372l-5.686-5.686 5.686-5.685h-7.372z" />
        </svg>
      );
    case 'dart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0175C2' }}>
          <path d="M4.1 11.2L0 15.3l3.6 7.2 4.1-1.3 10.8-10.8L4.1 11.2zm15.8-7.1l-3.6-3.6H9.1L4.1 5.5l11 11 4.8-12.4z" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#47A248' }}>
          <path d="M12 0c-.3 0-.6.1-.8.3C10.2 1.2 3 8.3 3 14.5 3 19.2 6.8 23 11.5 23h1c4.7 0 8.5-3.8 8.5-8.5C21 8.3 13.8 1.2 12.8.3c-.2-.2-.5-.3-.8-.3zm0 3.2c3.5 4.9 7 9.8 7 11.3 0 3.6-2.9 6.5-6.5 6.5s-6.5-2.9-6.5-6.5c0-1.5 3.5-6.4 7-11.3z" />
        </svg>
      );
    case 'git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#F05032' }}>
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72 1.006 1.777.285 2.497-.72.721-1.777.436-2.497-.285-.513-.513-.658-1.255-.435-1.9L12.9 8.378v6.822c.215.118.417.273.59.446.72.721.72 1.89 0 2.611-.721.721-1.89.721-2.611 0-.721-.721-.721-1.89 0-2.611.23-.23.5-.395.787-.492V8.375a2.203 2.203 0 01-.787-.492c-.516-.516-.658-1.258-.438-1.9L7.545 3.088.452 10.181c-.603.604-.603 1.582 0 2.188l10.48 10.478c.604.603 1.582.603 2.188 0l10.426-10.427c.604-.603.604-1.582 0-2.19z" />
        </svg>
      );
    case 'npm':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#CB3837' }}>
          <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0H1.763zM5.13 5.13h13.74v13.74H15.1V8.56h-3.43v10.31H5.13V5.13z" />
        </svg>
      );
    case 'sass':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#CC6699' }}>
          <path d="M11.968 0C5.358 0 0 5.358 0 11.968c0 6.61 5.358 11.968 11.968 11.968 6.61 0 11.968-5.358 11.968-11.968C23.936 5.358 18.578 0 11.968 0zm6.548 15.658c-.687 1.583-2.228 2.68-4.103 2.68-2.613 0-4.665-2.022-4.665-4.57 0-2.65 2.17-4.663 4.887-4.663 1.706 0 3.09.845 3.82 2.148l-1.63.85c-.412-.763-1.2-1.22-2.19-1.22-1.56 0-2.82 1.182-2.82 2.885 0 1.63 1.2 2.784 2.73 2.784 1.13 0 1.95-.584 2.39-1.397l1.58.503z" />
        </svg>
      );
    case 'figma':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 12c0-1.657-1.343-3-3-3S6 10.343 6 12s1.343 3 3 3 3-1.343 3-3z" fill="#0ACF83" />
          <path d="M6 6c0-1.657 1.343-3 3-3h3v6H9C7.343 9 6 7.657 6 6z" fill="#F24E1E" />
          <path d="M12 3h3c1.657 0 3 1.343 3 3s-1.343 3-3 3h-3V3z" fill="#FF7262" />
          <path d="M18 12c0 1.657-1.343 3-3 3h-3v-6h3c1.657 0 3 1.343 3 3z" fill="#1ABCFE" />
          <path d="M6 18c0-1.657 1.343-3 3-3h3v3c0 1.657-1.343 3-3 3s-3-1.343-3-3z" fill="#A259FF" />
        </svg>
      );
    case 'vscode':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#007ACC' }}>
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.291L7.818 8.87 2.87 5.12a.936.936 0 00-1.28.27L.18 7.78a.936.936 0 00.27 1.28l4.43 3.36-4.43 3.36a.936.936 0 00-.27 1.28l1.41 2.39a.936.936 0 001.28.27l4.95-3.75 8.686 8.369a1.494 1.494 0 001.706.291l4.94-2.377a1.494 1.494 0 00.865-1.35V3.937a1.494 1.494 0 00-.865-1.35zM18 18.25L10.36 12 18 5.75v12.5z" />
        </svg>
      );
    case 'linux':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#FCC624' }}>
          <path d="M12 0c-3.3 0-6 2.7-6 6v3c0 1.2.4 2.3 1 3.2L5 18c-.6.9-1 2-.1 2.8 1.1 1.1 3.5 2.2 7.1 2.2 3.6 0 6-1.1 7.1-2.2.9-.8.5-1.9-.1-2.8l-2-5.8c.6-.9 1-2 1-3.2V6c0-3.3-2.7-6-6-6zm-2 5c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm4 0c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm-2 4c1.1 0 2 .4 2 1h-4c0-.6.9-1 2-1z" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      );
  }
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onShowToast }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Database', 'Tools'];

  const filteredSkills = activeCategory === 'All'
    ? SKILL_CARDS_LIST
    : SKILL_CARDS_LIST.filter(item => item.category === activeCategory);

  const handleCardClick = (skill: SkillCardItem) => {
    onShowToast?.(
      skill.name,
      `${skill.category} (${skill.level}): ${skill.description}`,
      'info'
    );
  };

  return (
    <section id="skills" className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C29B38]/5 dark:bg-[#10B981]/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center text-center mb-10 sm:mb-12"
      >
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#C29B38] dark:text-[#E2BF65] mb-1.5 px-3 py-0.5 rounded-full bg-[#F4ECC8]/60 dark:bg-[#0D382B] border border-[#C29B38]/30 dark:border-[#E2BF65]/30">
          Technical Capabilities
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#08241C] dark:text-[#F3EFE3]">
          Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3227] via-[#C29B38] to-[#0A3227] dark:from-[#10B981] dark:via-[#E2BF65] dark:to-[#10B981]">Technologies</span>
        </h2>
        <p className="mt-2 max-w-xl text-xs sm:text-xs text-[#3B5249] dark:text-[#B0C4BC]">
          Core engineering competencies, frameworks, and developer toolkits.
        </p>
        <div className="w-12 h-0.5 bg-gradient-to-r from-[#C29B38] to-[#10B981] rounded-full mt-3"></div>
      </motion.div>

      {/* Top Grid: Technical Skills vs Professional Skills Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-12">
        {/* Technical Skills Column */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-[#07261D]/80 border border-[#E6DFCE] dark:border-[#0F3F32] shadow-xs backdrop-blur-xs"
        >
          <div className="flex items-center justify-between mb-4 border-b border-[#E6DFCE] dark:border-[#0F3F32] pb-2.5">
            <h3 className="text-base sm:text-lg font-bold text-[#08241C] dark:text-[#F3EFE3] tracking-tight">
              Technical Core Proficiency
            </h3>
            <span className="text-[11px] font-mono font-bold text-[#C29B38] dark:text-[#E2BF65]">01 / TECH</span>
          </div>

          <div className="space-y-3.5">
            {TECHNICAL_SKILLS.map((skill) => (
              <div key={skill.name} className="space-y-1">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-[#08241C] dark:text-[#F3EFE3]">{skill.name}</span>
                  <span className="text-[#C29B38] dark:text-[#E2BF65] font-mono text-xs font-bold">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#FAF8F2] dark:bg-[#031812] rounded-full overflow-hidden p-[1px] border border-[#E6DFCE] dark:border-[#0F3F32] shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0A3227] via-[#C29B38] to-[#10B981] dark:from-[#0F3F32] dark:via-[#E2BF65] dark:to-[#10B981] shadow-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Professional Skills Column */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-[#07261D]/80 border border-[#E6DFCE] dark:border-[#0F3F32] shadow-xs backdrop-blur-xs"
        >
          <div className="flex items-center justify-between mb-4 border-b border-[#E6DFCE] dark:border-[#0F3F32] pb-2.5">
            <h3 className="text-base sm:text-lg font-bold text-[#08241C] dark:text-[#F3EFE3] tracking-tight">
              Professional & Architectural
            </h3>
            <span className="text-[11px] font-mono font-bold text-[#C29B38] dark:text-[#E2BF65]">02 / SOFT</span>
          </div>

          <div className="space-y-3.5">
            {PROFESSIONAL_SKILLS.map((skill) => (
              <div key={skill.name} className="space-y-1">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-[#08241C] dark:text-[#F3EFE3]">{skill.name}</span>
                  <span className="text-[#C29B38] dark:text-[#E2BF65] font-mono text-xs font-bold">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#FAF8F2] dark:bg-[#031812] rounded-full overflow-hidden p-[1px] border border-[#E6DFCE] dark:border-[#0F3F32] shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0A3227] via-[#C29B38] to-[#10B981] dark:from-[#0F3F32] dark:via-[#E2BF65] dark:to-[#10B981] shadow-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Prominent Brand Skill Cards Grid Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Category Selection Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0A3227] text-white dark:bg-[#E2BF65] dark:text-[#031812] shadow-xs border border-[#0A3227] dark:border-[#E2BF65]'
                  : 'bg-white/80 dark:bg-[#07261D] text-[#3B5249] dark:text-[#B0C4BC] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38] dark:hover:border-[#E2BF65]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Compact Responsive Skill Cards Grid (2 cols mobile, 3 sm, 4 md, 6 lg) */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={skill.id}
                onClick={() => handleCardClick(skill)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleCardClick(skill);
                }}
                className="group relative rounded-xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38] dark:hover:border-[#E2BF65] p-3 sm:p-3.5 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-1 shadow-xs hover:shadow-md dark:hover:shadow-[#10B981]/10 cursor-pointer overflow-hidden"
              >
                {/* Accent Top Border Bar on Hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0A3227] via-[#C29B38] to-[#10B981] dark:from-[#10B981] dark:via-[#E2BF65] dark:to-[#10B981] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>

                <div className="flex items-center justify-between gap-2">
                  {/* Icon Wrapper */}
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] flex items-center justify-center group-hover:border-[#C29B38]/40 dark:group-hover:border-[#E2BF65]/40 transition-all shadow-inner shrink-0">
                    <ToolBrandIcon type={skill.iconType} className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110 duration-200" />
                  </div>

                  {/* Level Badge */}
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-[#F4ECC8] text-[#8F6E20] dark:bg-[#0D382B] dark:text-[#E2BF65] border border-[#C29B38]/20 dark:border-[#E2BF65]/20 shrink-0">
                    {skill.level}
                  </span>
                </div>

                {/* Text Information */}
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#08241C] dark:text-[#F3EFE3] group-hover:text-[#C29B38] dark:group-hover:text-[#E2BF65] transition-colors truncate">
                    {skill.name}
                  </h4>
                  <p className="text-[10px] text-[#3B5249] dark:text-[#B0C4BC] leading-tight mt-1 line-clamp-2">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};
