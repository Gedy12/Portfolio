import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { DeveloperProfile } from '../types';
import { NavSection } from './HeroLiquidReveal';

interface ContactStageProps {
  profile: DeveloperProfile;
  onNavigate: (section: NavSection) => void;
}

export const ContactStage: React.FC<ContactStageProps> = ({
  profile,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.socials.email
  )}&su=${encodeURIComponent("Let's Talk — Project / Opportunity")}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const channels = [
    { label: 'GitHub', value: '@Gedy12', href: profile.socials.github },
    { label: 'LinkedIn', value: 'in/geda-mulatu', href: profile.socials.linkedin },
    ...(profile.socials.telegram
      ? [{ label: 'Telegram', value: '@Gedy12', href: profile.socials.telegram }]
      : []),
  ];

  return (
    <section className="h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-2 pb-20 sm:pb-24 overflow-hidden">
      {/* Top Strip */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">
          03 // GET IN TOUCH
        </span>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Hero</span>
        </button>
      </div>

      {/* Main Editorial Contact Stage */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
            {profile.availability}
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.92] text-[clamp(2.4rem,6vw,5.2rem)] uppercase text-[var(--text)]">
            Let&apos;s build <br />
            <span className="text-[#641E2A] dark:text-[#C9B99A]">something real.</span>
          </h2>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-liquid-cta inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#18352B] dark:bg-[#C9B99A] text-[#F6F2EA] dark:text-[#18352B] hover:text-[#F6F2EA] dark:hover:text-[#F6F2EA] text-sm font-semibold tracking-wide transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Compose in Gmail</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] text-sm font-semibold hover:border-[#641E2A] dark:hover:border-[#C9B99A] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#641E2A] dark:text-[#C9B99A]" />
                  <span>Copied {profile.socials.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{profile.socials.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Direct Social Channels */}
        <div className="lg:col-span-5 flex flex-col border-t border-[var(--border)]">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 border-b border-[var(--border)] hover:px-2 transition-all"
            >
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {ch.label}
                </div>
                <div className="font-display font-bold text-lg text-[var(--text)] group-hover:text-[#641E2A] dark:group-hover:text-[#C9B99A] transition-colors">
                  {ch.value}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[#641E2A] dark:group-hover:text-[#C9B99A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
        <span>BASED IN {profile.location}</span>
        <span>DIRECT GMAIL: {profile.socials.email}</span>
      </div>
    </section>
  );
};
