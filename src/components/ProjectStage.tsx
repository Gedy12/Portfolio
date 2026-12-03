import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Github, Lock } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projectsData';
import { NavSection } from './HeroLiquidReveal';

interface ProjectStageProps {
  onNavigate: (section: NavSection) => void;
}

const FILTERS = ['All', 'Web', 'Full-Stack', 'Systems'] as const;

export const ProjectStage: React.FC<ProjectStageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const filtered =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  const [selectedId, setSelectedId] = useState<string>(FEATURED_PROJECTS[0].id);
  const activeProject =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? FEATURED_PROJECTS[0];

  return (
    <section className="h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-2 pb-20 sm:pb-24 overflow-hidden">
      {/* Top Strip */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">
            02 // SELECTED WORK
          </span>
          <div className="hidden sm:flex items-center gap-1 ml-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  const next =
                    f === 'All'
                      ? FEATURED_PROJECTS
                      : FEATURED_PROJECTS.filter((p) => p.category === f);
                  if (next[0]) setSelectedId(next[0].id);
                }}
                className={`px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-[#641E2A] text-[#F6F2EA]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Hero</span>
        </button>
      </div>

      {/* Main Split Showcase */}
      <div className="my-auto py-3 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center max-h-full overflow-y-auto no-scrollbar">
        {/* Left: Numbered Index List + Private Projects Note */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {filtered.map((project, index) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  onMouseEnter={() => setSelectedId(project.id)}
                  className={`group flex items-center justify-between py-2 sm:py-2.5 px-2.5 sm:px-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#641E2A] text-[#F6F2EA] rounded-lg my-0.5'
                      : 'hover:bg-[var(--surface)] text-[var(--text)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono-tech text-[11px] font-semibold ${
                        isSelected ? 'text-[#C9B99A]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base truncate">
                      {project.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono-tech text-[10px] uppercase tracking-wider shrink-0 ml-2 ${
                      isSelected ? 'text-[#F6F2EA]/85' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {project.category}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] sm:text-xs text-[var(--text-muted)]">
            <Lock className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)]" />
            <span>
              There are many other developed projects — additional client &amp; production repositories are private.
            </span>
          </div>
        </div>

        {/* Right: Active Project Detail Card */}
        <div className="lg:col-span-6 flex flex-col justify-between border border-[var(--border)] rounded-2xl overflow-hidden bg-[var(--surface)]">
          <div className="relative h-40 sm:h-52 w-full overflow-hidden bg-[#18352B]">
            <img
              src={activeProject.image}
              alt={activeProject.title}
              className="w-full h-full object-cover opacity-95 transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#18352B]/90 text-[#F6F2EA] font-mono-tech text-[10px] uppercase tracking-wider border border-[#C9B99A]/30">
              {activeProject.category}
            </div>
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-3">
            <div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--text)]">
                {activeProject.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2">
                {activeProject.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#641E2A] text-[#F6F2EA] text-xs font-semibold hover:bg-[#18352B] dark:hover:bg-[#C9B99A] dark:hover:text-[#18352B] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source</span>
                </a>
              )}
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#18352B] dark:bg-[#C9B99A] text-[#F6F2EA] dark:text-[#18352B] text-xs font-semibold hover:bg-[#641E2A] dark:hover:bg-[#641E2A] dark:hover:text-[#F6F2EA] transition-colors"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
        <span>{FEATURED_PROJECTS.length} FEATURED PROJECTS</span>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="text-[var(--text)] font-semibold hover:text-[#641E2A] dark:hover:text-[#C9B99A] transition-colors cursor-pointer"
        >
          NEXT: CONTACT →
        </button>
      </div>
    </section>
  );
};
