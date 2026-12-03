import React from 'react';
import { ArrowUpRight, Mail, Moon, Sun } from 'lucide-react';
import { NavSection } from './HeroLiquidReveal';
import { ClassicalMusicPlayer } from './ClassicalMusicPlayer';

interface TopNavProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  email: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'skill', label: 'Skill' },
  { id: 'project', label: 'Project' },
  { id: 'contact', label: 'Contact' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  email,
  isDark,
  onToggleTheme,
}) => {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent("Let's Talk — Project / Opportunity")}`;

  return (
    <>
      {/* Top Bar: Dark Mode Switch (Left) | Live Classical Music (Center) | "Let's Talk" Gmail Button (Right) */}
      <header className="relative z-40 w-full px-5 sm:px-10 lg:px-16 pt-4 sm:pt-5 pb-2 flex items-center justify-between gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[#641E2A] hover:text-[#641E2A] dark:hover:text-[#C9B99A] transition-colors cursor-pointer shrink-0"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Top Center: Live Classical Music Play / Pause */}
        <ClassicalMusicPlayer />

        <a
          href={gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-liquid-cta group inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#18352B] dark:bg-[#C9B99A] text-[#F6F2EA] dark:text-[#18352B] border border-[#18352B] dark:border-[#C9B99A] hover:border-[#641E2A] hover:text-[#F6F2EA] dark:hover:text-[#F6F2EA] text-xs sm:text-[13px] font-semibold tracking-wide transition-all duration-300 active:scale-95"
          title={`Compose email to ${email} in Gmail`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9B99A] dark:bg-[#641E2A] opacity-75 group-hover:bg-[#F6F2EA]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9B99A] dark:bg-[#641E2A] group-hover:bg-[#F6F2EA] transition-colors" />
          </span>
          <span className="whitespace-nowrap">Let&apos;s Talk</span>
          <span className="relative w-4 h-4 overflow-hidden flex items-center justify-center">
            <Mail className="w-3.5 h-3.5 absolute transition-transform duration-300 group-hover:-translate-y-5" />
            <ArrowUpRight className="w-3.5 h-3.5 absolute translate-y-5 transition-transform duration-300 group-hover:translate-y-0" />
          </span>
        </a>
      </header>

      {/* Bottom Center Floating Navigation Dock (Responsive on Mobile & Desktop) */}
      <nav
        aria-label="Primary Navigation"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1.5rem)] flex items-center justify-center gap-1 sm:gap-1.5 bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border)] rounded-full p-1.5 shadow-lg"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#641E2A] text-[#F6F2EA] shadow-xs'
                  : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
};
