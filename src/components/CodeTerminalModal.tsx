import React, { useState } from 'react';
import { X, Copy, Check, Terminal, FileCode, Play } from 'lucide-react';
import { CODE_SNIPPET } from '../data/portfolioData';

interface CodeTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message?: string) => void;
}

export const CodeTerminalModal: React.FC<CodeTerminalModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'output'>('code');

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    onShowToast('Code copied!', 'TypeScript developer snippet saved to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0D1B2A] border border-[#1E3347] rounded-2xl shadow-2xl overflow-hidden flex flex-col font-mono text-[#E2E8F0]">
        {/* Terminal Title Bar */}
        <div className="px-4 py-3 bg-[#07111F] border-b border-[#1E3347] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <div className="flex items-center gap-2 pl-2 border-l border-[#1E3347] text-xs text-[#94A3B8]">
              <FileCode className="w-3.5 h-3.5 text-teal-400" />
              <span>geda.ts</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="p-1.5 rounded-lg bg-[#0D1B2A] hover:bg-[#1E3347] text-[#E2E8F0] transition-colors cursor-pointer"
              title="Copy snippet"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-teal-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-teal-400" />
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#0D1B2A] hover:bg-[#1E3347] text-[#E2E8F0] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center border-b border-[#1E3347] bg-[#07111F]/50 text-xs">
          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2 border-r border-[#1E3347] flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
              activeTab === 'code'
                ? 'bg-[#0D1B2A] text-teal-400 border-b-2 border-b-teal-400'
                : 'text-[#94A3B8] hover:text-[#E2E8F0]'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            TypeScript Source
          </button>
          <button
            onClick={() => setActiveTab('output')}
            className={`px-4 py-2 border-r border-[#1E3347] flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
              activeTab === 'output'
                ? 'bg-[#0D1B2A] text-teal-400 border-b-2 border-b-teal-400'
                : 'text-[#94A3B8] hover:text-[#E2E8F0]'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-teal-400" />
            Console Output
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4 bg-[#07111F] text-xs text-[#E2E8F0] overflow-x-auto max-h-[60vh] leading-relaxed font-mono">
          {activeTab === 'code' ? (
            <pre className="text-[#E2E8F0] font-mono">
              <code>{CODE_SNIPPET}</code>
            </pre>
          ) : (
            <div className="space-y-2 font-mono">
              <p className="text-slate-500">$ ts-node geda.ts</p>
              <p className="text-teal-400">
                [SUCCESS] Executed Geda Mulatu Developer Profile script
              </p>
              <div className="p-3 rounded-lg bg-[#0D1B2A] border border-[#1E3347] text-[#E2E8F0] space-y-1">
                <p className="text-teal-400 font-bold">Hello World! Welcome to Geda Mulatu&apos;s portfolio.</p>
                <p className="text-[#94A3B8] text-[11px]">Role: Software Engineering Student & Full-Stack Developer</p>
                <p className="text-[#94A3B8] text-[11px]">Location: Ethiopia 🇪🇹</p>
                <p className="text-[#94A3B8] text-[11px]">Status: Ready for engineering collaborations!</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#07111F] border-t border-[#1E3347] text-[11px] text-[#94A3B8] flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Terminal className="w-3 h-3 text-teal-400" />
            TypeScript v5.8 • Node.js ES2022
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded bg-[#0D1B2A] text-[#E2E8F0] hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
