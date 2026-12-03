import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import { NavSection } from './HeroLiquidReveal';

interface SkillStageProps {
  onNavigate: (section: NavSection) => void;
}

const CATEGORIES: ('Frontend' | 'Backend' | 'Database' | 'Mobile')[] = [
  'Frontend',
  'Backend',
  'Database',
  'Mobile',
];

export const SkillStage: React.FC<SkillStageProps> = ({ onNavigate }) => {
  return (
    <section className="h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-2 pb-20 sm:pb-24 overflow-hidden">
      {/* Header Row */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">
            01 // CAPABILITIES
          </span>
          <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            — FULL-STACK &amp; MOBILE
          </span>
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

      {/* Title + 3-Column Architectural Grid */}
      <div className="my-auto py-3 flex flex-col gap-5 sm:gap-7 max-h-full overflow-y-auto no-scrollbar">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[var(--text)]">
            Technical <span className="text-[#641E2A] dark:text-[#C9B99A]">Stack</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm">
            Tools and languages I use daily to architect, build, and ship production software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 lg:gap-4">
          {CATEGORIES.map((category, idx) => {
            const items = SKILLS_DATA.filter((s) => s.category === category);
            return (
              <div
                key={category}
                className="flex flex-col border border-[var(--border)] rounded-2xl p-4 sm:p-5 bg-[var(--surface)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 mb-3">
                  <span className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-[var(--text)]">
                    {category}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent-text)]">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {items.map((skill) => (
                    <div
                      key={skill.id}
                      className="group flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-[#18352B] dark:hover:bg-[#C9B99A] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold leading-tight text-[var(--text)] group-hover:text-[#F6F2EA] dark:group-hover:text-[#18352B]">
                          {skill.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] group-hover:text-[#C9B99A] dark:group-hover:text-[#18352B]/80 line-clamp-1">
                          {skill.description}
                        </div>
                      </div>
                      {skill.badge && (
                        <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg)] text-[var(--text)] group-hover:bg-[#641E2A] group-hover:text-[#F6F2EA] shrink-0 ml-2">
                          {skill.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
        <span>{SKILLS_DATA.length} CORE TECHNOLOGIES</span>
        <button
          type="button"
          onClick={() => onNavigate('project')}
          className="text-[var(--text)] font-semibold hover:text-[#641E2A] dark:hover:text-[#C9B99A] transition-colors cursor-pointer"
        >
          NEXT: PROJECTS →
        </button>
      </div>
    </section>
  );
};
