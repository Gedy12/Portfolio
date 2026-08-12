import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { DeveloperProfile } from '../types';

interface HeroSectionProps {
  profile: DeveloperProfile;
  onOpenProjects: () => void;
  onOpenContact: () => void;
  onOpenTerminalModal: () => void;
  onShowToast: (title: string, message?: string, type?: 'success' | 'info') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onOpenProjects,
  onOpenContact,
  onOpenTerminalModal,
}) => {
  const specialties = [
    { title: 'Software Engineering', active: false },
    { title: 'Full-Stack Development', active: true },
    { title: 'Cross-Platform Mobile', active: false },
    { title: 'REST APIs & Architecture', active: false },
  ];

  const techLogos = [
    { name: 'Next.js', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Laravel', icon: '🔥' },
    { name: 'Flutter', icon: '💙' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'PHP', icon: '🐘' },
  ];

  return (
    <section className="relative overflow-hidden pt-4 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full min-h-[82vh] flex flex-col justify-between">
      {/* Emerald Ink & Champagne Radial Backlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] bg-emerald-900/15 dark:bg-emerald-800/20 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[300px] bg-amber-500/10 dark:bg-amber-400/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Main Hero Body */}
      <div className="relative z-10 my-auto py-4">
        {/* Giant Watermark Typography */}
        <div className="absolute inset-x-0 top-0 sm:top-1 flex justify-center items-center pointer-events-none select-none z-0 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-[14vw] sm:text-[13vw] lg:text-[12vw] font-black tracking-[-0.05em] uppercase leading-none text-[#E6DFCE]/80 dark:text-[#083025]/50 font-mono whitespace-nowrap text-center"
          >
            GEDA MULATU
          </motion.h1>
        </div>

        {/* 3-Column Overlay Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center pt-14 sm:pt-20 lg:pt-24">
          
          {/* Left Column: Refined Typography & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 space-y-6 text-left order-2 lg:order-1"
          >
            {/* Eyebrow: Tighter Tracking & Champagne Accent */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4ECC8] dark:bg-[#07261D] border border-[#C29B38]/40 dark:border-[#E2BF65]/35 text-[#8F6E20] dark:text-[#E2BF65] text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.18em] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C29B38] dark:text-[#E2BF65]" />
              <span>SOFTWARE ENGINEER</span>
            </div>

            {/* Main Headline with Varied Font Weights & Tighter Tracking */}
            <h2 className="text-xl sm:text-2xl lg:text-[28px] leading-[1.3] tracking-[-0.025em] font-sans">
              <span className="font-light text-[#1A332B] dark:text-[#D8E5E0]">
                Building software that solves{' '}
              </span>
              <span className="font-extrabold text-[#08241C] dark:text-white underline decoration-[#C29B38]/60 dark:decoration-[#E2BF65]/60 underline-offset-4">
                real-world problems.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-[#51635C] dark:text-[#94ABA1] leading-relaxed max-w-md font-medium tracking-tight">
              Software Engineering student & developer specializing in scalable web services, full-stack applications, and mobile solutions using Next.js, React, Flutter, and Laravel.
            </p>

            {/* High-Impact CTA Block */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-mono font-black text-[#08241C] dark:text-white hover:text-[#9A7B31] dark:hover:text-[#E2BF65] transition-colors cursor-pointer py-2 tracking-[0.05em]"
              >
                <span className="text-[#A07C2E] dark:text-[#E2BF65]">// HIRE ME</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform text-[#A07C2E] dark:text-[#E2BF65]" />
              </button>

              <button
                onClick={onOpenProjects}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3EFE3] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38] dark:hover:border-[#E2BF65]/60 text-[#08241C] dark:text-[#F3EFE3] text-xs font-semibold transition-all cursor-pointer shadow-xs"
              >
                <span>View Projects</span>
              </button>

              <button
                onClick={onOpenTerminalModal}
                className="p-2.5 rounded-xl bg-[#F3EFE3] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38] dark:hover:border-[#E2BF65]/60 text-[#8F6E20] dark:text-[#E2BF65] transition-all cursor-pointer"
                title="View Code Terminal"
              >
                <Terminal className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Center Column: Portrait Frame in Emerald Ink & Champagne */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-4 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
              {/* Soft Ambient Radial Backlight */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#C29B38]/25 via-[#0A3227]/20 to-[#E2BF65]/20 rounded-3xl blur-2xl opacity-80 pointer-events-none"></div>

              {/* Main Portrait Frame */}
              <div className="relative rounded-3xl overflow-hidden bg-[#F3EFE3] dark:bg-[#07261D] border-2 border-[#E6DFCE] dark:border-[#0F3F32] shadow-2xl group">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-top transition-transform duration-700 group-hover:scale-103"
                />

                {/* Bottom Overlay Info in Emerald Ink Frame */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#031812]/95 via-[#031812]/70 to-transparent flex items-center justify-between text-white">
                  <div>
                    <h3 className="font-extrabold text-base text-[#F3EFE3] tracking-tight">
                      Geda Mulatu
                    </h3>
                    <p className="text-xs font-mono text-[#E2BF65] flex items-center gap-1.5 font-medium">
                      <span>Software Engineer</span>
                      <span>•</span>
                      <span>Ethiopia 🇪🇹</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Specialty Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4 space-y-3 text-left lg:text-right order-3"
          >
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#A89874] dark:text-[#7A938A] block mb-3">
                CORE FOCUS
              </span>
            </div>

            <div className="space-y-2.5">
              {specialties.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl transition-all duration-300 ${
                    item.active
                      ? 'bg-[#F4ECC8] dark:bg-[#07261D] border border-[#C29B38]/50 dark:border-[#E2BF65]/40 text-[#08241C] dark:text-[#E2BF65] font-extrabold shadow-xs'
                      : 'text-[#51635C] dark:text-[#94ABA1] font-medium hover:text-[#08241C] dark:hover:text-[#F3EFE3]'
                  }`}
                >
                  <p className="text-sm sm:text-base tracking-tight font-sans">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Tech Ribbon / Ticker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-10 pt-6 border-t border-[#E6DFCE] dark:border-[#0F3F32]"
      >
        <div className="flex items-center justify-between gap-6 overflow-x-auto py-2 no-scrollbar">
          {techLogos.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2 text-[#51635C] dark:text-[#94ABA1] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors font-mono font-bold text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              <span className="text-base">{tech.icon}</span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
