import React, { useState } from 'react';
import { X, ExternalLink, Github, Code2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projectsData';

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyNotice: (msg: string) => void;
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({
  isOpen,
  onClose,
  onCopyNotice,
}) => {
  const [filter, setFilter] = useState<'All' | 'Web' | 'Mobile' | 'Full-Stack'>('All');

  if (!isOpen) return null;

  const filteredProjects = FEATURED_PROJECTS.filter((p) =>
    filter === 'All' ? true : p.category === filter
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031812]/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E6DFCE] dark:border-[#0F3F32] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#F4ECC8] dark:bg-[#031812] text-[#8F6E20] dark:text-[#E2BF65]">
                <Code2 className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-[#08241C] dark:text-[#F3EFE3]">Featured Projects</h2>
            </div>
            <p className="text-xs text-[#51635C] dark:text-[#94ABA1] mt-1">
              Explore web and mobile solutions built by Geda Mulatu.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#51635C] hover:text-[#08241C] dark:text-[#94ABA1] dark:hover:text-[#F3EFE3] rounded-xl bg-[#FAF8F2] dark:bg-[#031812] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="px-6 py-3 bg-[#FAF8F2] dark:bg-[#031812] border-b border-[#E6DFCE] dark:border-[#0F3F32] flex items-center gap-2 overflow-x-auto">
          {(['All', 'Web', 'Mobile', 'Full-Stack'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#08241C] dark:bg-[#E2BF65] text-[#F3EFE3] dark:text-[#031812] shadow-xs'
                  : 'bg-[#E6DFCE]/50 dark:bg-[#0F3F32]/50 text-[#08241C] dark:text-[#94ABA1] hover:text-[#08241C] dark:hover:text-[#F3EFE3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-lg"
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-[#E6DFCE] dark:bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031812] via-[#031812]/30 to-transparent"></div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#031812]/90 border border-[#0F3F32] text-[11px] font-mono text-[#E2BF65] backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#08241C] dark:text-[#F3EFE3] group-hover:text-[#A07C2E] dark:group-hover:text-[#E2BF65] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#51635C] dark:text-[#94ABA1] mt-2 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-[#07261D] text-[#08241C] dark:text-[#D8E5E0] border border-[#E6DFCE] dark:border-[#0F3F32]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white dark:bg-[#07261D] text-xs font-semibold text-[#08241C] dark:text-[#F3EFE3] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/40 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Code
                    </a>
                  )}
                  {project.demoUrl && (
                    <button
                      onClick={() =>
                        onCopyNotice(`Opened preview for ${project.title}`)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#F4ECC8] dark:bg-[#07261D] text-[#8F6E20] dark:text-[#E2BF65] hover:bg-[#EBDFA8] dark:hover:bg-[#0A3327] text-xs font-semibold border border-[#C29B38]/30 transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF8F2] dark:bg-[#031812] border-t border-[#E6DFCE] dark:border-[#0F3F32] flex items-center justify-between text-xs text-[#51635C] dark:text-[#94ABA1]">
          <span>
            Need a custom application? <strong className="text-[#08241C] dark:text-[#F3EFE3]">Let’s build together.</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#E6DFCE] dark:bg-[#07261D] text-[#08241C] dark:text-[#F3EFE3] hover:bg-[#D9CFBA] dark:hover:bg-[#0A3327] transition-colors cursor-pointer font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
