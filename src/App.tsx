import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TopNav } from './components/TopNav';
import { HeroLiquidReveal, NavSection } from './components/HeroLiquidReveal';
import { SkillStage } from './components/SkillStage';
import { ProjectStage } from './components/ProjectStage';
import { ContactStage } from './components/ContactStage';
import { INITIAL_PROFILE } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio_theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[var(--bg)] text-[var(--text)] flex flex-col">
      {/* Subtle Paper Grain Overlay */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-50" aria-hidden="true" />

      {/* Top Navigation Bar */}
      <TopNav
        activeSection={activeSection}
        onNavigate={setActiveSection}
        email={INITIAL_PROFILE.socials.email}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Single-Viewport Stage (Zero Page Scroll) */}
      <main className="relative flex-1 min-h-0 w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {activeSection === 'home' && (
              <HeroLiquidReveal
                profile={INITIAL_PROFILE}
                onNavigate={setActiveSection}
              />
            )}
            {activeSection === 'skill' && (
              <SkillStage onNavigate={setActiveSection} />
            )}
            {activeSection === 'project' && (
              <ProjectStage onNavigate={setActiveSection} />
            )}
            {activeSection === 'contact' && (
              <ContactStage
                profile={INITIAL_PROFILE}
                onNavigate={setActiveSection}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
