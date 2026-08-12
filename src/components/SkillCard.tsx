import React from 'react';
import { SkillItem } from '../types';

interface SkillCardProps {
  skill: SkillItem;
  onClick?: () => void;
}

// Custom SVG Icons for Tech Stack
export const TechIcon: React.FC<{ id: string; className?: string }> = ({ id, className = "w-6 h-6" }) => {
  switch (id) {
    case 'html':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm15.57 6.03H6.81l.24 2.76h9.75l-.54 6.03-4.29 1.17-4.29-1.17-.27-3.03H4.71l.48 5.73 6.81 1.89 6.78-1.89 1.02-11.49H17.07z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-.828-.356-.312-.461-.637-.461-1.033 0-.68.513-1.18 1.344-1.18.784 0 1.28.32 1.58.911.238.458.283.568.828.361.503-.182.356-.12.637-.585-.357-.611-.848-1.162-1.553-1.488-.737-.32-1.897-.378-2.732-.014-1.01.442-1.745 1.4-1.745 2.58 0 1.09.585 1.94 1.745 2.45 1.109.489 2.122.753 2.502 1.05.474.37.607.788.607 1.259 0 .93-.763 1.57-1.872 1.57-1.289 0-1.956-.639-2.296-1.549-.158-.415-.178-.442-.741-.29-.444.119-.344.08-.553.535.39.87.971 1.521 1.83 1.862.83.33 2.13.31 3.01.03 1.21-.38 2.05-1.39 2.05-2.783zm-8.204-1.056c0 .87-.197 1.39-.738 1.77-.584.39-1.482.43-2.282.16-.621-.21-1.031-.62-1.291-1.28-.158-.42-.148-.48-.689-.31-.482.15-.353.1-.532.55.33.91 1.03 1.63 2.02 1.93.98.29 2.35.18 3.19-.34.92-.58 1.35-1.56 1.35-3.21V9.22h-1.03v7.999z" />
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.6 17.5L9.5 7.1h2.1l6 8.5v1.9zm-4.1-1.9l-6.9-9.8H8v10.5h1.7V9.7l5.8 8.2h2z" />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.152 1.378c-1.341-.537-3.036-.782-5.087-.782H3.75v22.808h8.847c2.196 0 3.966-.341 5.311-1.025 1.832-.927 2.808-2.488 2.808-4.54 0-1.805-.854-3.146-2.56-4.025 1.22-.683 1.83-1.854 1.83-3.513 0-1.683-.878-3.098-2.834-3.923zm-8.802 3.83h2.952c1.293 0 2.22.195 2.781.585.561.39.841 1.025.841 1.903 0 .854-.28 1.488-.841 1.903-.561.415-1.488.61-2.781.61H8.35V5.208zm3.268 13.928H8.35v-5.269h3.268c1.512 0 2.585.244 3.22.732.634.488.951 1.244.951 2.269 0 1.025-.317 1.781-.951 2.269-.635.488-1.708.732-3.22.732z" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case 'php':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.002 0a12 12 0 100 24 12 12 0 000-24zM6.86 15.69H5.16L6.5 7.9h2.95c1.47 0 2.27.65 2.05 1.93-.2 1.15-.99 2.1-2.26 2.1H7.72l-.75 3.76zm3.11-5.11c.54 0 .9-.38.99-.9.08-.5-.18-.83-.7-.83H8.72l-.33 1.73h1.58zm5.55 5.11h-1.7l.63-3.14h-1.8l-.63 3.14H10.3l1.34-7.79h1.7l-.54 3.03h1.8l.54-3.03h1.71l-1.33 7.79zm5.35-3.88c-.2 1.15-.99 2.1-2.26 2.1h-1.52l-.75 3.76h-1.7l1.34-7.79h2.95c1.47 0 2.27.65 2.05 1.93zm-3.01 1.27c.54 0 .9-.38.99-.9.08-.5-.18-.83-.7-.83h-1.54l-.33 1.73h1.58z" />
        </svg>
      );
    case 'laravel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.84 6.78l-9.82-5.67a2.02 2.02 0 00-2.04 0L1.16 6.78A2.02 2.02 0 00.14 8.53v11.34a2.02 2.02 0 001.02 1.75l9.82 5.67a2.02 2.02 0 002.04 0l9.82-5.67a2.02 2.02 0 001.02-1.75V8.53a2.02 2.02 0 00-1.02-1.75zm-10.84 15.5l-8.5-4.9V9.58l8.5 4.9v7.8zm1-9.53l-8.48-4.9 8.48-4.9 8.48 4.9-8.48 4.9zm8.5 4.63l-7.5 4.33v-7.8l7.5-4.33v7.8z" />
        </svg>
      );
    case 'java':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.851 18.56s-.917.534.612.656c1.872.149 4.425.105 6.276-.412 0 0 .565.319 1.13.565-2.617 1.056-7.882.802-9.61-.173.801-.252 1.592-.636 1.592-.636zm-1.03-3.076s-1.08.677.464.814c2.253.201 5.864.218 7.978-.456 0 0 .393.361.859.565-3.132 1.081-9.458.825-11.23-.225 1.082-.249 1.929-.698 1.929-.698zm12.302.261s-.682 1.033-2.905 1.834c-2.822 1.018-8.629 1.349-11.837.261 0 0-1.423.858-.452 1.08 2.042.467 9.878 1.088 13.064-.537 1.189-.607 2.13-2.638 2.13-2.638zm-6.239-13.882s1.884 1.884-1.246 4.767c-2.484 2.29-1.288 3.593.181 5.068-2.695-2.228-3.038-4.183-1.033-6.19 2.274-2.274 2.098-3.645 2.098-3.645zm-1.884 2.502s2.695 2.483.271 5.342c-1.923 2.273-.452 3.618.723 4.974-2.94-2.148-2.736-4.521-.837-6.556 1.832-1.961 1.843-3.76 1.843-3.76z" />
        </svg>
      );
    case 'csharp':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.5 2C6.25 2 2 6.25 2 11.5S6.25 21 11.5 21 21 16.75 21 11.5 16.75 2 11.5 2zm2.8 13.8c-.8.5-1.8.8-2.8.8-2.8 0-5-2.2-5-5s2.2-5 5-5c1 0 2 .3 2.8.8l-1.1 1.7c-.5-.3-1.1-.5-1.7-.5-1.8 0-3.2 1.4-3.2 3s1.4 3 3.2 3c.6 0 1.2-.2 1.7-.5l1.1 1.7zm3.7-2.1h-1.1v1.5h-1.1v-1.5h-1.1v-1h1.1V11.2h-1.1v-1h1.1V8.7h1.1v1.5h1.1V8.7h1.1v1.5h1.1v1h-1.1v1.5h1.1v1h-1.1zm-1.1-2.5v1.5h1.1V11.2h-1.1z" />
        </svg>
      );
    case 'cpp':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.38 12.38l-9.82 5.67a2.02 2.02 0 01-2.04 0L.7 12.38a2.02 2.02 0 010-3.5L10.52 3.2a2.02 2.02 0 012.04 0l9.82 5.68a2.02 2.02 0 010 3.5zm-8.88.12v-2h-1.5v2h-2v1.5h2v2h1.5v-2h2v-1.5h-2zm6v0v-2h-1.5v2h-2v1.5h2v2h1.5v-2h2v-1.5h-2z" />
        </svg>
      );
    case 'flutter':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14.314 0L2.3 12 6 15.7 21.686 0h-7.372zm0 10.371l-5.3 5.3 5.3 5.3 7.371-7.371h-7.371zm-3.686 3.686l-3.685 3.686 3.685 3.686h7.371l-3.686-3.686 3.686-3.686h-7.371z" />
        </svg>
      );
    case 'dart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.1 12l3.4-3.4 9.1 9.1-3.4 3.4L4.1 12zm7.6-9.6L3.4 10.7l2.8 2.8L14.5 5.2l-2.8-2.8zM12 0l8.5 8.5-3.5 3.5L8.5 3.5 12 0zm3.5 11.9l5 5L12 24l-5-5 8.5-7.1z" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      );
  }
};

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onClick }) => {
  return (
    <div
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      }}
      className="group relative rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 dark:hover:border-[#E2BF65]/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-xs cursor-pointer overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Card Header: Icon & Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 text-[#A07C2E] dark:text-[#E2BF65]">
            <TechIcon id={skill.id} className="w-6 h-6" />
          </div>

          <span className="px-2.5 py-1 rounded-md bg-[#F4ECC8] dark:bg-[#031812] border border-[#C29B38]/30 dark:border-[#E2BF65]/30 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8F6E20] dark:text-[#E2BF65]">
            {skill.badge || skill.category}
          </span>
        </div>

        {/* Tech Title */}
        <h3 className="text-base font-bold text-[#08241C] dark:text-[#F3EFE3] group-hover:text-[#A07C2E] dark:group-hover:text-[#E2BF65] transition-colors flex items-center gap-1.5">
          {skill.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-[#51635C] dark:text-[#94ABA1] mt-1.5 leading-relaxed">
          {skill.description}
        </p>
      </div>

      {/* Footer Indicator */}
      <div className="mt-4 pt-3 border-t border-[#E6DFCE] dark:border-[#0F3F32] flex items-center justify-between text-[11px] font-mono text-[#51635C] dark:text-[#94ABA1]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C29B38] dark:bg-[#E2BF65]"></span>
          {skill.category}
        </span>
        <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity text-[#A07C2E] dark:text-[#E2BF65] font-semibold">
          Active →
        </span>
      </div>
    </div>
  );
};
