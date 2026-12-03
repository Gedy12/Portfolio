import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DeveloperProfile } from '../types';

export type NavSection = 'home' | 'skill' | 'project' | 'contact';

interface HeroLiquidRevealProps {
  profile: DeveloperProfile;
  onNavigate: (section: NavSection) => void;
}

const TRAIL_COUNT = 10;

export const HeroLiquidReveal: React.FC<HeroLiquidRevealProps> = ({
  profile,
  onNavigate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

  const animState = useRef({
    targetX: 0,
    targetY: 0,
    lastX: 0,
    lastY: 0,
    speed: 0,
    active: false,
    nodes: Array.from({ length: TRAIL_COUNT }, (_, i) => ({
      x: 0,
      y: 0,
      r: Math.max(28, 140 - i * 11),
    })),
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const initX = rect.width * 0.68;
    const initY = rect.height * 0.45;
    animState.current.targetX = initX;
    animState.current.targetY = initY;
    animState.current.lastX = initX;
    animState.current.lastY = initY;
    animState.current.nodes.forEach((n) => {
      n.x = initX;
      n.y = initY;
    });

    const handlePointerMove = (e: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;

      animState.current.targetX = x;
      animState.current.targetY = y;
      animState.current.active = true;

      setHasMoved(true);
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };

    const handlePointerLeave = () => {
      animState.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      const state = animState.current;
      const bounds = container.getBoundingClientRect();

      if (!state.active) {
        state.targetX = bounds.width * 0.7 + Math.cos(t * 0.7) * 55;
        state.targetY = bounds.height * 0.46 + Math.sin(t * 0.9) * 35;
      }

      const dx = state.targetX - state.lastX;
      const dy = state.targetY - state.lastY;
      const instantSpeed = Math.min(Math.hypot(dx, dy), 80);
      state.speed += (instantSpeed - state.speed) * 0.15;
      state.lastX = state.targetX;
      state.lastY = state.targetY;

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const node = state.nodes[i];
        const leader = i === 0 ? { x: state.targetX, y: state.targetY } : state.nodes[i - 1];

        const ease = i === 0 ? 0.24 : Math.max(0.14, 0.32 - i * 0.018);
        node.x += (leader.x - node.x) * ease;
        node.y += (leader.y - node.y) * ease;

        const wobble = Math.sin(t * 3.2 + i * 0.9) * (4 + i * 0.5);
        const speedBoost = i === 0 ? state.speed * 0.45 : state.speed * 0.25;
        const baseRadius = i === 0 ? 136 : Math.max(24, 120 - i * 10);
        const radius = baseRadius + wobble + speedBoost;

        const circleEl = circleRefs.current[i];
        if (circleEl) {
          circleEl.setAttribute('cx', node.x.toFixed(1));
          circleEl.setAttribute('cy', node.y.toFixed(1));
          circleEl.setAttribute('r', Math.max(10, radius).toFixed(1));
        }
      }

      if (ringRef.current && state.active) {
        const lead = state.nodes[0];
        ringRef.current.style.transform = `translate3d(${lead.x}px, ${lead.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = '1';
      } else if (ringRef.current) {
        ringRef.current.style.opacity = '0';
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none"
      aria-label="Hero section with liquid cursor reveal"
    >
      {/* Hidden SVG defining the Gooey Liquid Metaball Mask */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-0" aria-hidden="true">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -10"
              result="goo"
            />
          </filter>
          <mask id="liquid-reveal-mask" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="black" />
            <g filter="url(#liquid-goo)">
              {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
                <circle
                  key={i}
                  ref={(el) => {
                    circleRefs.current[i] = el;
                  }}
                  cx="50%"
                  cy="50%"
                  r={120 - i * 10}
                  fill="white"
                />
              ))}
            </g>
          </mask>
        </defs>
      </svg>

      {/* ==================== LAYER 1: BASE EDITORIAL LAYER ==================== */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-2 pb-20 sm:pb-24">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[var(--text-muted)] border-b border-[var(--border)] pb-3">
          <span>09.03° N, 38.74° E — {profile.location}</span>
          <span className="hidden sm:inline-block">{profile.availability}</span>
          <span>FOLIO / 2026</span>
        </div>

        {/* Center Hero Typography + Portrait Frame */}
        <div className="relative my-auto grid grid-cols-1 min-[588px]:grid-cols-12 gap-4 min-[588px]:gap-6 items-center">
          <div className="order-2 min-[588px]:order-1 min-[588px]:col-span-7 lg:col-span-8 z-10 flex flex-col items-center text-center min-[588px]:items-start min-[588px]:text-left">
            <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#641E2A] dark:bg-[#C9B99A]" />
              <span className="font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent-text)]">
                {profile.role} — Web &amp; Mobile
              </span>
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.88] text-[clamp(2.4rem,8vw,8.4rem)] text-[var(--text)] uppercase">
              <span className="block">Geda</span>
              <span className="block text-[#641E2A] dark:text-[#C9B99A]">Mulatu</span>
            </h1>

            <p className="mt-3 sm:mt-6 max-w-xl text-xs sm:text-sm md:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
              Software engineering student &amp; developer crafting fast, intentional web and mobile
              applications with{' '}
              <span className="text-[var(--text)] font-semibold">
                React, Next.js, Laravel &amp; Flutter
              </span>
              .
            </p>
          </div>

          {/* Portrait Card: Centered above name below 588px; Right side >= 588px */}
          <div className="order-1 min-[588px]:order-2 min-[588px]:col-span-5 lg:col-span-4 flex justify-center min-[588px]:justify-end items-center">
            <div className="relative w-[min(68vw,16.5rem)] h-[min(32dvh,16.5rem)] min-[588px]:w-44 min-[588px]:h-60 md:w-56 md:h-76 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-[#641E2A]/35 dark:border-[#C9B99A]/40 bg-[#18352B] shadow-xl">
              <img
                src={profile.profileImage}
                alt="Geda Mulatu"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18352B]/80 via-transparent to-transparent" />
              <div className="hidden min-[588px]:flex absolute bottom-3 lg:bottom-4 left-3 lg:left-4 right-3 lg:right-4 justify-between items-center font-mono-tech text-[9px] lg:text-[10px] uppercase tracking-widest text-[#F6F2EA]">
                <span>GEDA MULATU</span>
                <span className="px-2 py-0.5 rounded bg-[#641E2A] text-[#F6F2EA]">
                  HOVER REVEAL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action & Coordinate Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--border)] pt-4">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('project')}
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--text)] hover:text-[#641E2A] dark:hover:text-[#C9B99A] transition-colors cursor-pointer"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <span className="text-[var(--border)]">/</span>
            <button
              type="button"
              onClick={() => onNavigate('skill')}
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              Tech Stack
            </button>
            <span className="text-[var(--border)] hidden sm:inline">/</span>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span className="hidden md:inline">
              {hasMoved ? 'LIQUID REVEAL ACTIVE' : 'MOVE CURSOR TO REVEAL'}
            </span>
            <span className="px-2.5 py-1 rounded bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] tabular-nums">
              X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* ==================== LAYER 2: LIQUID REVEALED INVERTED LAYER ==================== */}
      <div
        className="pointer-events-none absolute inset-0 z-20 bg-[var(--reveal-bg)] text-[var(--reveal-text)]"
        style={{
          mask: 'url(#liquid-reveal-mask)',
          WebkitMask: 'url(#liquid-reveal-mask)',
        }}
        aria-hidden="true"
      >
        <div className="h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-2 pb-20 sm:pb-24">
          {/* Top Metadata Strip (Inverted) */}
          <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[var(--reveal-muted)] border-b border-[var(--reveal-border)] pb-3">
            <span>09.03° N, 38.74° E — {profile.location}</span>
            <span className="hidden sm:inline-block">CRAFTED WITH INTENT</span>
            <span>FOLIO / 2026</span>
          </div>

          {/* Center Typography + Portrait */}
          <div className="relative my-auto grid grid-cols-1 min-[588px]:grid-cols-12 gap-4 min-[588px]:gap-6 items-center">
            <div className="order-2 min-[588px]:order-1 min-[588px]:col-span-7 lg:col-span-8 z-10 flex flex-col items-center text-center min-[588px]:items-start min-[588px]:text-left">
              <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--reveal-accent)]" />
                <span className="font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[var(--reveal-accent)]">
                  FULL-STACK &amp; MOBILE ARCHITECT
                </span>
              </div>

              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.88] text-[clamp(2.4rem,8vw,8.4rem)] uppercase">
                <span className="block text-[var(--reveal-text)]">Geda</span>
                <span className="block text-[var(--reveal-accent)]">Mulatu</span>
              </h2>

              <p className="mt-3 sm:mt-6 max-w-xl text-xs sm:text-sm md:text-base lg:text-lg text-[var(--reveal-muted)] leading-relaxed font-normal">
                Code with craft. Ship with purpose. Turning complex real-world problems into{' '}
                <span className="text-[var(--reveal-text)] font-semibold">
                  clean, resilient digital products
                </span>
                .
              </p>
            </div>

            {/* Revealed Portrait: Centered above name below 588px; Right side >= 588px */}
            <div className="order-1 min-[588px]:order-2 min-[588px]:col-span-5 lg:col-span-4 flex justify-center min-[588px]:justify-end items-center">
              <div className="relative w-[min(68vw,16.5rem)] h-[min(32dvh,16.5rem)] min-[588px]:w-44 min-[588px]:h-60 md:w-56 md:h-76 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-[#641E2A] shadow-2xl bg-[#0E1E18]">
                <img
                  src={profile.profileImage}
                  alt="Geda Mulatu"
                  className="w-full h-full object-cover object-top scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#641E2A]/70 via-transparent to-transparent" />
                <div className="hidden min-[588px]:flex absolute bottom-3 lg:bottom-4 left-3 lg:left-4 right-3 lg:right-4 justify-between items-center font-mono-tech text-[9px] lg:text-[10px] uppercase tracking-widest text-[#F6F2EA]">
                  <span>GEDA MULATU</span>
                  <span className="px-2 py-0.5 rounded bg-[#18352B] text-[#C9B99A]">
                    STUDIO // ET
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar (Inverted) */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--reveal-border)] pt-4">
            <div className="flex items-center gap-3 sm:gap-5 font-mono-tech text-xs uppercase tracking-wider text-[var(--reveal-text)]">
              <span className="text-[var(--reveal-accent)] font-semibold">Selected Work ↗</span>
              <span className="opacity-30">/</span>
              <span>Tech Stack</span>
              <span className="opacity-30 hidden sm:inline">/</span>
              <span className="hidden sm:inline">GitHub</span>
            </div>

            <div className="flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--reveal-accent)]">
              <span className="hidden md:inline font-semibold">STUDIO LAYER REVEALED</span>
              <span className="px-2.5 py-1 rounded bg-[#641E2A] text-[#F6F2EA] tabular-nums">
                X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Pointer Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-30 w-5 h-5 rounded-full border-2 border-[#641E2A] dark:border-[#C9B99A] transition-opacity duration-200 opacity-0 hidden md:block"
      />
    </section>
  );
};
