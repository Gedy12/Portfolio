import React from 'react';
import gmLogoImg from '../assets/images/gm_logo_1786541259649.jpg';

interface GMLogoProps {
  className?: string;
  useImage?: boolean;
}

export const GMLogo: React.FC<GMLogoProps> = ({
  className = 'w-10 h-10',
  useImage = true,
}) => {
  if (useImage) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-white/90 dark:bg-[#031812]/90 border border-[#C29B38]/30 dark:border-[#E2BF65]/30 shadow-xs ${className}`}>
        <img
          src={gmLogoImg}
          alt="GM Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal contrast-125 dark:contrast-100"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Emerald Metallic Gradient */}
        <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B4D3A" />
          <stop offset="50%" stopColor="#126850" />
          <stop offset="100%" stopColor="#063225" />
        </linearGradient>

        {/* Gold Metallic Gradient */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E5C0" />
          <stop offset="30%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#AA820A" />
          <stop offset="100%" stopColor="#E6C875" />
        </linearGradient>

        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="1" floodColor="#000000" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Top Left Green G with Gold Edge */}
      <g filter="url(#goldGlow)">
        {/* Letter G Main */}
        <path
          d="M 50 22 C 34 22 22 32 22 48 C 22 64 34 74 50 74 C 58 74 64 70 68 64 L 68 50 L 48 50 L 48 40 L 80 40 L 80 66 C 72 76 62 82 48 82 C 26 82 10 68 10 48 C 10 26 26 12 50 12 C 64 12 76 18 84 28 L 72 38 C 66 30 58 22 50 22 Z"
          fill="url(#emeraldGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
        />

        {/* Sharp Diagonal Blade from G extending Top-Right */}
        <path
          d="M 40 50 L 88 12 L 82 22 Z"
          fill="url(#emeraldGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="1"
        />

        {/* Sharp Diagonal Blade from M extending Bottom-Left */}
        <path
          d="M 52 48 L 12 85 L 24 78 Z"
          fill="url(#goldGrad)"
          stroke="#063225"
          strokeWidth="0.8"
        />

        {/* Letter M Bottom Right */}
        <path
          d="M 46 45 L 58 45 L 68 68 L 78 45 L 90 45 L 90 88 L 80 88 L 80 58 L 71 80 L 65 80 L 56 58 L 56 88 L 46 88 Z"
          fill="url(#goldGrad)"
          stroke="#5C4508"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
};
