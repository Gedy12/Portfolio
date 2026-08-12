import React from 'react';
import { ExternalLink, Github, Sparkles, FolderCode, Smartphone, Globe, Layers } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDemo?: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDemo }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Mobile':
        return <Smartphone className="w-3.5 h-3.5 text-sky-400" />;
      case 'Full-Stack':
        return <Layers className="w-3.5 h-3.5 text-indigo-400" />;
      default:
        return <Globe className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <div className="group relative rounded-2xl bg-[#111115] border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden flex flex-col justify-between h-full">
      {/* Top Image Container */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900/90 border-b border-white/5">
        <img
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/30 to-transparent"></div>

        {/* Category Pill Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0A0B]/80 border border-white/15 backdrop-blur-md text-[11px] font-mono font-semibold text-gray-200 shadow-md">
          {getCategoryIcon(project.category)}
          <span>{project.category}</span>
        </div>

        {/* Top Right Quick Action Glow */}
        <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-[#0A0A0B]/80 border border-white/15 backdrop-blur-md text-gray-400 group-hover:text-blue-400 transition-colors">
          <FolderCode className="w-4 h-4" />
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight leading-snug">
            {project.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-gray-400 mt-2.5 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-5 pt-4 border-t border-white/5">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-white/5 text-gray-300 border border-white/10 group-hover:border-blue-500/20 group-hover:text-blue-200 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Buttons: GitHub & Live Demo */}
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-bold text-white transition-all cursor-pointer"
                aria-label={`View GitHub source code for ${project.title}`}
              >
                <Github className="w-4 h-4 text-blue-400" />
                <span>Source Code</span>
              </a>
            )}

            {project.demoUrl && (
              <button
                onClick={() => onOpenDemo ? onOpenDemo(project) : window.open(project.demoUrl, '_blank')}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30 hover:shadow-blue-900/50 text-xs font-bold transition-all cursor-pointer"
                aria-label={`Open live demo for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
