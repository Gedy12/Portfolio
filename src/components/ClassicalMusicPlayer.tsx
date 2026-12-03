import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Generates an in-memory 16-second seamless Rain + Piano WAV Blob URL
 * so playback uses a standard HTMLAudioElement with zero network dependency.
 */
function createRainPianoWavUrl(): string {
  const sampleRate = 22050;
  const durationSec = 16;
  const numSamples = sampleRate * durationSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // RIFF / WAV header (16-bit mono PCM)
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  const mix = new Float32Array(numSamples);

  // 1. Soft, steady rain ambience bed
  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < numSamples; i++) {
    const white = Math.random() * 2 - 1;
    lp1 = lp1 * 0.88 + white * 0.12;
    lp2 = lp2 * 0.65 + lp1 * 0.35;
    // Gentle raindrop shimmer + soft hiss
    mix[i] = (lp2 * 0.16 + lp1 * 0.05);
  }

  // 2. Expressive Rain Piano melody & warm chords (16s loop)
  const notes: { time: number; freq: number; dur: number; amp: number }[] = [
    // Bar 1 (Dmaj9)
    { time: 0.0, freq: 146.83, dur: 3.6, amp: 0.28 },
    { time: 0.05, freq: 293.66, dur: 2.8, amp: 0.24 },
    { time: 0.5, freq: 369.99, dur: 2.4, amp: 0.22 },
    { time: 1.0, freq: 440.0, dur: 2.4, amp: 0.24 },
    { time: 1.5, freq: 554.37, dur: 2.2, amp: 0.22 },
    { time: 2.2, freq: 659.25, dur: 2.4, amp: 0.25 },
    { time: 3.0, freq: 440.0, dur: 1.8, amp: 0.20 },

    // Bar 2 (Bm7)
    { time: 4.0, freq: 123.47, dur: 3.6, amp: 0.28 },
    { time: 4.05, freq: 246.94, dur: 2.8, amp: 0.24 },
    { time: 4.5, freq: 293.66, dur: 2.4, amp: 0.22 },
    { time: 5.0, freq: 369.99, dur: 2.4, amp: 0.24 },
    { time: 5.5, freq: 440.0, dur: 2.2, amp: 0.22 },
    { time: 6.2, freq: 587.33, dur: 2.4, amp: 0.25 },
    { time: 7.0, freq: 369.99, dur: 1.8, amp: 0.20 },

    // Bar 3 (Gmaj7)
    { time: 8.0, freq: 98.0, dur: 3.6, amp: 0.28 },
    { time: 8.05, freq: 196.0, dur: 2.8, amp: 0.24 },
    { time: 8.5, freq: 246.94, dur: 2.4, amp: 0.22 },
    { time: 9.0, freq: 293.66, dur: 2.4, amp: 0.24 },
    { time: 9.5, freq: 369.99, dur: 2.2, amp: 0.22 },
    { time: 10.2, freq: 493.88, dur: 2.4, amp: 0.25 },
    { time: 11.0, freq: 293.66, dur: 1.8, amp: 0.20 },

    // Bar 4 (Em9 -> A6)
    { time: 12.0, freq: 164.81, dur: 3.6, amp: 0.28 },
    { time: 12.05, freq: 246.94, dur: 2.8, amp: 0.24 },
    { time: 12.5, freq: 329.63, dur: 2.4, amp: 0.22 },
    { time: 13.0, freq: 369.99, dur: 2.4, amp: 0.24 },
    { time: 13.8, freq: 440.0, dur: 2.2, amp: 0.25 },
    { time: 14.6, freq: 329.63, dur: 1.8, amp: 0.20 },
  ];

  for (const n of notes) {
    const startIdx = Math.floor(n.time * sampleRate);
    const totalLen = Math.floor(n.dur * sampleRate);
    const attackLen = Math.floor(0.018 * sampleRate);

    for (let j = 0; j < totalLen; j++) {
      const idx = (startIdx + j) % numSamples;
      const t = j / sampleRate;
      const env =
        j < attackLen
          ? j / attackLen
          : Math.exp(-2.1 * (t / n.dur));

      // Rich piano harmonic blend (fundamental + 2nd + soft 3rd)
      const wave =
        Math.sin(2 * Math.PI * n.freq * t) * 0.68 +
        Math.sin(2 * Math.PI * n.freq * 2 * t) * 0.24 * Math.exp(-1.5 * t) +
        Math.sin(2 * Math.PI * n.freq * 3 * t) * 0.08 * Math.exp(-2.5 * t);

      mix[idx] += wave * env * n.amp;
    }
  }

  // Soft-clip & write 16-bit PCM
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.tanh(mix[i] * 1.15);
    view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, clamped)) * 32767, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export const ClassicalMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const wavUrl = createRainPianoWavUrl();
    const audio = new Audio(wavUrl);
    audio.loop = true;
    audio.volume = 0.85;
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    // Attempt autoplay on load/refresh
    audio.play().catch(() => {
      setIsPlaying(false);
    });

    // If browser blocked autoplay, start immediately on first user gesture anywhere
    const unlockOnGesture = (e: Event) => {
      if (btnRef.current && btnRef.current.contains(e.target as Node)) return;
      if (userPausedRef.current || !audio.paused) return;
      audio.play().catch(() => {});
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });
    window.addEventListener('click', unlockOnGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      window.removeEventListener('click', unlockOnGesture);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      URL.revokeObjectURL(wavUrl);
    };
  }, []);

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
    } else {
      userPausedRef.current = false;
      audio.play().catch(() => {});
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      title={isPlaying ? 'Pause background music' : 'Play background music'}
      className={`group inline-flex items-center gap-2 px-3.5 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
        isPlaying
          ? 'bg-[#641E2A] text-[#F6F2EA] border-[#641E2A] shadow-sm'
          : 'bg-[var(--surface)] text-[var(--text)] border-[var(--border)] hover:border-[#641E2A] dark:hover:border-[#C9B99A]'
      }`}
    >
      <span className="flex items-center justify-center w-4 h-4">
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        )}
      </span>

      {/* Animated Equalizer Bars */}
      <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            isPlaying
              ? 'h-3 bg-[#C9B99A] animate-pulse'
              : 'h-1.5 bg-[var(--text-muted)]'
          }`}
        />
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            isPlaying
              ? 'h-2 bg-[#F6F2EA] animate-pulse [animation-delay:150ms]'
              : 'h-2.5 bg-[var(--text-muted)]'
          }`}
        />
        <span
          className={`w-[2px] rounded-full transition-all duration-300 ${
            isPlaying
              ? 'h-3 bg-[#C9B99A] animate-pulse [animation-delay:300ms]'
              : 'h-1 bg-[var(--text-muted)]'
          }`}
        />
      </span>
    </button>
  );
};
