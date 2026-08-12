import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Sparkles, FolderGit2, ArrowRight } from 'lucide-react';
import { SAMPLE_PROJECTS } from '../data/portfolioData';

interface ProjectsSectionProps {
  onShowToast: (title: string, message?: string, type?: 'success' | 'info') => void;
  onOpenModal?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onShowToast, onOpenModal }) => {
  return (
    <section id="projects" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-emerald-900/10 dark:bg-emerald-800/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C29B38]/40 dark:border-[#E2BF65]/35 bg-[#F4ECC8] dark:bg-[#07261D] text-[#8F6E20] dark:text-[#E2BF65] text-xs font-mono font-semibold tracking-widest uppercase mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FEATURED PORTFOLIO</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#08241C] dark:text-[#F3EFE3] mb-3">
          Featured <span className="text-[#A07C2E] dark:text-[#E2BF65]">Projects</span>
        </h2>

        <p className="text-base text-[#51635C] dark:text-[#94ABA1] max-w-2xl leading-relaxed font-medium">
          Real-world applications built with modern web and mobile frameworks, clean code, and practical architecture.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SAMPLE_PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] overflow-hidden hover:border-[#C29B38]/50 dark:hover:border-[#E2BF65]/50 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-lg"
          >
            <div>
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-[#FAF8F2] dark:bg-[#031812]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031812]/90 via-[#031812]/30 to-transparent"></div>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#031812]/90 border border-[#0F3F32] text-[11px] font-mono text-[#E2BF65] backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#08241C] dark:text-[#F3EFE3] group-hover:text-[#A07C2E] dark:group-hover:text-[#E2BF65] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#51635C] dark:text-[#94ABA1] mt-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#FAF8F2] dark:bg-[#031812] text-[#08241C] dark:text-[#D8E5E0] border border-[#E6DFCE] dark:border-[#0F3F32]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links Bar */}
            <div className="p-6 pt-0 flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] text-xs font-semibold text-[#08241C] dark:text-[#F3EFE3] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/40 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  Code
                </a>
              )}
              {project.demoUrl && (
                <button
                  onClick={() =>
                    onShowToast('Project Preview', `Opening demo for ${project.title}`, 'info')
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F4ECC8] dark:bg-[#07261D] text-[#8F6E20] dark:text-[#E2BF65] hover:bg-[#EBDFA8] dark:hover:bg-[#0A3327] text-xs font-semibold border border-[#C29B38]/30 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Projects Modal Button */}
      {onOpenModal && (
        <div className="mt-12 text-center">
          <button
            onClick={onOpenModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FAF8F2] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 text-[#08241C] dark:text-[#F3EFE3] font-semibold text-xs hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-all cursor-pointer shadow-xs"
          >
            <FolderGit2 className="w-4 h-4 text-[#A07C2E] dark:text-[#E2BF65]" />
            <span>Explore All Projects in Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
};
