import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Github, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { GMLogo } from './GMLogo';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenTerminalModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenContact,
  onOpenTerminalModal,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#top' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E6DFCE] dark:border-[#0F3F32] bg-[#FAF8F2]/95 dark:bg-[#031812]/95 backdrop-blur-md shadow-sm dark:shadow-black/60'
          : 'border-b border-[#E6DFCE]/60 dark:border-[#0F3F32]/60 bg-[#FAF8F2]/80 dark:bg-[#031812]/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Brand & Role */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => handleNavClick('#top')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="group-hover:scale-105 transition-transform">
              <GMLogo className="w-10 h-10 sm:w-11 sm:h-11" />
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg text-[#08241C] dark:text-[#F3EFE3] tracking-tight group-hover:text-[#A07C2E] dark:group-hover:text-[#E2BF65] transition-colors">
                Geda Mulatu
              </span>
              <span className="text-[11px] font-mono text-[#51635C] dark:text-[#94ABA1] font-medium leading-none tracking-tight">
                Software Engineer
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#51635C] dark:text-[#94ABA1]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors cursor-pointer py-1 relative group font-sans tracking-tight"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C29B38] dark:bg-[#E2BF65] group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
        </nav>

        {/* Status Indicator: Open to work */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Open to work</span>
        </div>

        {/* Right Side Controls: GitHub, Theme Toggle, CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* GitHub Icon Link */}
          <a
            href="https://github.com/Gedy12"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-xl bg-[#F3EFE3] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] hover:border-[#C29B38]/50 transition-all cursor-pointer"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl bg-[#F3EFE3] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] hover:border-[#C29B38]/50 transition-all cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E2BF65] transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-[#08241C] transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          {/* Let's Talk CTA in Emerald Ink & Champagne Accent */}
          <button
            onClick={onOpenContact}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl bg-[#08241C] hover:bg-[#0C3B2E] dark:bg-[#E2BF65] dark:hover:bg-[#D4B354] text-[#F3EFE3] dark:text-[#031812] transition-all cursor-pointer shadow-sm hover:shadow-md"
          >
            <Mail className="w-4 h-4" />
            <span>Let&apos;s Talk</span>
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-[#F3EFE3] dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F2] dark:bg-[#031812] border-b border-[#E6DFCE] dark:border-[#0F3F32] px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 rounded-xl text-sm font-medium text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] hover:bg-[#F3EFE3] dark:hover:bg-[#07261D] transition-all cursor-pointer flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#51635C] dark:text-[#94ABA1] font-mono">→</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
