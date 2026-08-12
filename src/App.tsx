import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectsModal } from './components/ProjectsModal';
import { ContactModal } from './components/ContactModal';
import { CodeTerminalModal } from './components/CodeTerminalModal';
import { Toast } from './components/Toast';
import { INITIAL_PROFILE } from './data/portfolioData';
import { DeveloperProfile, ToastMessage } from './types';

export default function App() {
  const [profile] = useState<DeveloperProfile>(INITIAL_PROFILE);

  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isTerminalModalOpen, setIsTerminalModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, message?: string, type: 'success' | 'info' = 'success') => {
    setToast({
      id: Date.now().toString(),
      title,
      message,
      type,
    });
  };

  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsContactOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-teal-500/30 selection:text-teal-200 transition-colors duration-300 scroll-smooth">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Navigation / Header */}
      <Navbar
        onOpenContact={scrollToContact}
        onOpenTerminalModal={() => setIsTerminalModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-12">
        {/* 2. Hero Section */}
        <HeroSection
          profile={profile}
          onOpenProjects={() => setIsProjectsOpen(true)}
          onOpenContact={scrollToContact}
          onOpenTerminalModal={() => setIsTerminalModalOpen(true)}
          onShowToast={showToast}
        />

        {/* 3. About Me Section */}
        <AboutSection onOpenContact={scrollToContact} />

        {/* 4. Skills & Technologies Section */}
        <SkillsSection onShowToast={showToast} />

        {/* 5. Featured Projects Section */}
        <ProjectsSection
          onShowToast={showToast}
          onOpenModal={() => setIsProjectsOpen(true)}
        />

        {/* 6. Contact Section */}
        <ContactSection onShowToast={showToast} />
      </main>

      {/* 7. Footer */}
      <Footer onOpenContact={scrollToContact} />

      {/* Interactive Modals */}
      <ProjectsModal
        isOpen={isProjectsOpen}
        onClose={() => setIsProjectsOpen(false)}
        onCopyNotice={(msg) => showToast('Project Explorer', msg, 'info')}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        profile={profile}
        onShowToast={showToast}
      />

      <CodeTerminalModal
        isOpen={isTerminalModalOpen}
        onClose={() => setIsTerminalModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Global Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
