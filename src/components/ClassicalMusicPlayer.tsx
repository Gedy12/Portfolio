import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Generates an in-memory 16-second seamless Soft Music (warm ambient piano & pad) WAV Blob URL
 * with zero rain noise and reliable HTMLAudioElement playback.
 */
function createSoftMusicWavUrl(): string {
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

  // 1. Warm sustained ambient pad chords (4 bars x 4s = 16s, no noise)
  const pads: { start: number; dur: number; freqs: number[] }[] = [
    { start: 0, dur: 4, freqs: [146.83, 220.0, 277.18] },   // Dmaj7 pad
    { start: 4, dur: 4, freqs: [123.47, 185.0, 246.94] },   // Bm7 pad
    { start: 8, dur: 4, freqs: [98.0, 146.83, 196.0] },     // Gmaj7 pad
    { start: 12, dur: 4, freqs: [110.0, 164.81, 220.0] },   // A6 pad
  ];

  for (const pad of pads) {
    const startIdx = Math.floor(pad.start * sampleRate);
    const totalLen = Math.floor(pad.dur * sampleRate);
    const fadeLen = Math.floor(0.8 * sampleRate);

    for (let j = 0; j < totalLen; j++) {
      const idx = (startIdx + j) % numSamples;
      const t = j / sampleRate;
      const env =
        j < fadeLen
          ? j / fadeLen
          : j > totalLen - fadeLen
          ? (totalLen - j) / fadeLen
          : 1;

      let sum = 0;
      for (const f of pad.freqs) {
        sum += Math.sin(2 * Math.PI * f * t);
      }
      mix[idx] += (sum / pad.freqs.length) * env * 0.16;
    }
  }

  // 2. Soft melodic piano notes over the warm pad
  const notes: { time: number; freq: number; dur: number; amp: number }[] = [
    // Bar 1 (Dmaj9)
    { time: 0.0, freq: 293.66, dur: 2.8, amp: 0.24 },
    { time: 0.55, freq: 369.99, dur: 2.4, amp: 0.21 },
    { time: 1.1, freq: 440.0, dur: 2.4, amp: 0.23 },
    { time: 1.75, freq: 554.37, dur: 2.2, amp: 0.20 },
    { time: 2.45, freq: 659.25, dur: 2.4, amp: 0.23 },
    { time: 3.2, freq: 440.0, dur: 1.8, amp: 0.18 },

    // Bar 2 (Bm7)
    { time: 4.0, freq: 246.94, dur: 2.8, amp: 0.24 },
    { time: 4.55, freq: 293.66, dur: 2.4, amp: 0.21 },
    { time: 5.1, freq: 369.99, dur: 2.4, amp: 0.23 },
    { time: 5.75, freq: 440.0, dur: 2.2, amp: 0.20 },
    { time: 6.45, freq: 587.33, dur: 2.4, amp: 0.23 },
    { time: 7.2, freq: 369.99, dur: 1.8, amp: 0.18 },

    // Bar 3 (Gmaj7)
    { time: 8.0, freq: 196.0, dur: 2.8, amp: 0.24 },
    { time: 8.55, freq: 246.94, dur: 2.4, amp: 0.21 },
    { time: 9.1, freq: 293.66, dur: 2.4, amp: 0.23 },
    { time: 9.75, freq: 369.99, dur: 2.2, amp: 0.20 },
    { time: 10.45, freq: 493.88, dur: 2.4, amp: 0.23 },
    { time: 11.2, freq: 293.66, dur: 1.8, amp: 0.18 },

    // Bar 4 (A6)
    { time: 12.0, freq: 220.0, dur: 2.8, amp: 0.24 },
    { time: 12.55, freq: 277.18, dur: 2.4, amp: 0.21 },
    { time: 13.1, freq: 329.63, dur: 2.4, amp: 0.23 },
    { time: 13.85, freq: 440.0, dur: 2.2, amp: 0.22 },
    { time: 14.65, freq: 329.63, dur: 1.8, amp: 0.18 },
  ];

  for (const n of notes) {
    const startIdx = Math.floor(n.time * sampleRate);
    const totalLen = Math.floor(n.dur * sampleRate);
    const attackLen = Math.floor(0.025 * sampleRate);

    for (let j = 0; j < totalLen; j++) {
      const idx = (startIdx + j) % numSamples;
      const t = j / sampleRate;
      const env =
        j < attackLen
          ? j / attackLen
          : Math.exp(-2.2 * (t / n.dur));

      const wave =
        Math.sin(2 * Math.PI * n.freq * t) * 0.72 +
        Math.sin(2 * Math.PI * n.freq * 2 * t) * 0.22 * Math.exp(-1.6 * t) +
        Math.sin(2 * Math.PI * n.freq * 3 * t) * 0.06 * Math.exp(-2.6 * t);

      mix[idx] += wave * env * n.amp;
    }
  }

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
    const wavUrl = createSoftMusicWavUrl();
    const audio = new Audio(wavUrl);
    audio.loop = true;
    audio.volume = 0.85;
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    audio.play().catch(() => {
      setIsPlaying(false);
    });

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
      aria-label={isPlaying ? 'Pause soft music' : 'Play soft music'}
      title={isPlaying ? 'Pause soft music' : 'Play soft music'}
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
