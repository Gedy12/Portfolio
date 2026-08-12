import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, SendHorizontal } from 'lucide-react';
import { GMLogo } from './GMLogo';

interface FooterProps {
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const scrollToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'top' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  const currentYear = 2026;

  return (
    <footer className="relative w-full bg-[#FAF8F2] dark:bg-[#031812] text-[#51635C] dark:text-[#94ABA1] border-t border-[#E6DFCE] dark:border-[#0F3F32] pt-12 pb-8 overflow-hidden transition-colors">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C29B38]/40 dark:via-[#E2BF65]/40 to-transparent"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6DFCE] dark:border-[#0F3F32] items-start">
          {/* Brand & Description Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <GMLogo className="w-9 h-9" />
              <span className="text-xl font-extrabold tracking-tight text-[#08241C] dark:text-[#F3EFE3]">
                Geda Mulatu
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F4ECC8] dark:bg-[#07261D] border border-[#C29B38]/30 dark:border-[#E2BF65]/30 text-[#8F6E20] dark:text-[#E2BF65] text-[11px] font-mono font-medium">
                Software Engineer
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#51635C] dark:text-[#94ABA1] max-w-sm leading-relaxed">
              Building modern web and mobile applications with clean code and thoughtful architecture.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#08241C] dark:text-[#F3EFE3]">
              Navigation
            </h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Column */}
          <div className="md:col-span-3 space-y-3 md:text-right">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#08241C] dark:text-[#F3EFE3]">
              Connect
            </h4>
            <div className="flex items-center md:justify-end gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/Gedy12"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] flex items-center justify-center text-[#08241C] dark:text-[#F3EFE3] transition-all duration-300 hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4" />
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/Gedy12"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] flex items-center justify-center text-[#08241C] dark:text-[#F3EFE3] transition-all duration-300 hover:-translate-y-0.5"
              >
                <SendHorizontal className="w-4 h-4" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/gedamulatu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] flex items-center justify-center text-[#08241C] dark:text-[#F3EFE3] transition-all duration-300 hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              {/* Email */}
              <button
                onClick={() => {
                  if (onOpenContact) {
                    onOpenContact();
                  } else {
                    scrollToSection('contact');
                  }
                }}
                aria-label="Send Email"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 hover:text-[#A07C2E] dark:hover:text-[#E2BF65] flex items-center justify-center text-[#08241C] dark:text-[#F3EFE3] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#51635C] dark:text-[#94ABA1]">
          <p>© {currentYear} Geda Mulatu. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block text-[#51635C] dark:text-[#94ABA1] text-[11px] font-mono">
              Ethiopia 🇪🇹
            </span>

            {/* Back to Top Button */}
            <button
              onClick={() => scrollToSection('top')}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#07261D] hover:bg-[#08241C] hover:text-[#F3EFE3] dark:hover:bg-[#E2BF65] dark:hover:text-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] transition-all duration-300 cursor-pointer text-xs"
              title="Back to top"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
