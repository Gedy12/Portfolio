import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Laptop, Sparkles, CheckCircle2, ArrowRight, Cpu } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Software Engineering Student',
      description: 'Currently pursuing software engineering in Ethiopia, building a strong foundation in computer science, object-oriented programming, data structures, algorithms, and system architecture.',
      color: 'text-[#C29B38] dark:text-[#E2BF65] bg-[#F4ECC8] dark:bg-[#07261D] border-[#C29B38]/30 dark:border-[#E2BF65]/30',
    },
    {
      icon: Laptop,
      title: 'Practical Problem Solving',
      description: 'Focused on creating useful software solutions that solve real-world problems—spanning cross-platform mobile apps, administrative portals, e-commerce, and community systems.',
      color: 'text-[#A07C2E] dark:text-[#E2BF65] bg-[#F4ECC8] dark:bg-[#07261D] border-[#C29B38]/30 dark:border-[#E2BF65]/30',
    },
    {
      icon: Cpu,
      title: 'Modern Tech Stack',
      description: 'Proficient across frontend reactivity (React, Next.js, Tailwind), robust backend frameworks (PHP, Laravel, Java, C#, C++), and native mobile SDKs (Flutter, Dart).',
      color: 'text-[#C29B38] dark:text-[#E2BF65] bg-[#F4ECC8] dark:bg-[#07261D] border-[#C29B38]/30 dark:border-[#E2BF65]/30',
    },
  ];

  return (
    <section id="about" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-900/10 dark:bg-emerald-800/10 rounded-full blur-[140px] pointer-events-none"></div>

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
          <span>BACKGROUND & FOCUS</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#08241C] dark:text-[#F3EFE3] mb-3">
          About <span className="text-[#A07C2E] dark:text-[#E2BF65]">Me</span>
        </h2>

        <p className="text-base text-[#51635C] dark:text-[#94ABA1] max-w-2xl leading-relaxed font-medium">
          Software engineering student & developer dedicated to crafting functional, clean, and reliable applications.
        </p>
      </motion.div>

      {/* Main Grid: Left Bio Card + Right Highlight Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Bio Card (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] p-6 sm:p-8 flex flex-col justify-between shadow-sm dark:shadow-2xl relative overflow-hidden"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-[#E6DFCE] dark:border-[#0F3F32]">
              <div className="w-12 h-12 rounded-xl bg-[#F4ECC8] dark:bg-[#031812] border border-[#C29B38]/30 dark:border-[#E2BF65]/30 flex items-center justify-center text-[#8F6E20] dark:text-[#E2BF65] shrink-0 font-extrabold text-lg">
                GM
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#08241C] dark:text-[#F3EFE3]">Geda Mulatu</h3>
                <p className="text-xs text-[#A07C2E] dark:text-[#E2BF65] font-mono">Software Engineering Student • Ethiopia 🇪🇹</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#1A332B] dark:text-[#D8E5E0] leading-relaxed pt-2">
              Hello! I am <strong className="text-[#08241C] dark:text-white">Geda Mulatu</strong>, a software engineering student and developer based in Ethiopia. I specialize in building full-lifecycle web and mobile software applications that solve real-world problems.
            </p>

            <p className="text-sm text-[#51635C] dark:text-[#94ABA1] leading-relaxed">
              My engineering approach prioritizes clean architecture, intuitive user experience, and practical efficiency. Whether engineering cross-platform mobile apps with <strong className="text-[#08241C] dark:text-[#F3EFE3]">Flutter & Dart</strong>, building modern frontend interfaces with <strong className="text-[#08241C] dark:text-[#F3EFE3]">React, Next.js, and Tailwind CSS</strong>, or architecting backend services in <strong className="text-[#08241C] dark:text-[#F3EFE3]">PHP, Laravel, Java, C#, and C++</strong>, I strive for quality in every commit.
            </p>

            {/* Core Values Checklist */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1A332B] dark:text-[#D8E5E0]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] dark:text-[#E2BF65] shrink-0" />
                <span>Clean Code & Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] dark:text-[#E2BF65] shrink-0" />
                <span>Mobile-First Responsive UI</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] dark:text-[#E2BF65] shrink-0" />
                <span>Cross-Platform Flutter Apps</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] dark:text-[#E2BF65] shrink-0" />
                <span>REST APIs & Database Design</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E6DFCE] dark:border-[#0F3F32] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-2xl font-extrabold text-[#08241C] dark:text-[#F3EFE3]">13+</div>
                <div className="text-[11px] font-mono text-[#51635C] dark:text-[#94ABA1] uppercase">Technologies</div>
              </div>
              <div className="w-[1px] h-8 bg-[#E6DFCE] dark:bg-[#0F3F32]"></div>
              <div>
                <div className="text-2xl font-extrabold text-[#A07C2E] dark:text-[#E2BF65]">3+</div>
                <div className="text-[11px] font-mono text-[#51635C] dark:text-[#94ABA1] uppercase">Featured Projects</div>
              </div>
            </div>

            {onOpenContact && (
              <button
                onClick={onOpenContact}
                className="group px-5 py-2.5 rounded-xl bg-[#08241C] hover:bg-[#0C3B2E] dark:bg-[#E2BF65] dark:hover:bg-[#D4B354] text-[#F3EFE3] dark:text-[#031812] font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Highlight Pillars (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col gap-4 justify-between"
        >
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 dark:hover:border-[#E2BF65]/50 transition-all duration-300 hover:-translate-y-0.5 group shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl border ${item.color} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#08241C] dark:text-[#F3EFE3] group-hover:text-[#A07C2E] dark:group-hover:text-[#E2BF65] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#51635C] dark:text-[#94ABA1] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
