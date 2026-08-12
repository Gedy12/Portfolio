import React, { useState } from 'react';
import { X, Mail, Copy, Check, Send, Github, Linkedin, SendHorizontal } from 'lucide-react';
import { DeveloperProfile } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: DeveloperProfile;
  onShowToast: (title: string, message?: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  profile,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.socials.email);
    setCopied(true);
    onShowToast('Email copied to clipboard!', profile.socials.email);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Missing required fields', 'Please fill in name, email, and message.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onShowToast('Message Sent!', `Thanks ${formData.name}, Geda will get back to you shortly.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-[#1E3347] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-[#1E3347] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <Mail className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-[#E2E8F0]">Get in Touch</h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8] mt-1">
              Connect with Geda Mulatu for software engineering roles, client projects, or opportunities.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#E2E8F0] rounded-xl bg-slate-100 dark:bg-[#07111F] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Direct Email Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-slate-500 dark:text-[#94A3B8] uppercase tracking-wider">
                  Direct Email
                </p>
                <p className="text-sm font-bold text-teal-700 dark:text-teal-400 truncate">
                  {profile.socials.email}
                </p>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-[#1E3347] hover:border-teal-500/40 text-xs font-medium text-slate-700 dark:text-[#E2E8F0] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span className="text-teal-600 dark:text-teal-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links Bar */}
          <div className="flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] hover:border-teal-500/40 text-xs font-semibold text-slate-800 dark:text-[#E2E8F0] hover:text-teal-600 dark:hover:text-teal-400 transition-all"
            >
              <Github className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] hover:border-teal-500/40 text-xs font-semibold text-slate-800 dark:text-[#E2E8F0] hover:text-teal-600 dark:hover:text-teal-400 transition-all"
            >
              <Linkedin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              LinkedIn
            </a>
            {profile.socials.telegram && (
              <a
                href={profile.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] hover:border-teal-500/40 text-xs font-semibold text-slate-800 dark:text-[#E2E8F0] hover:text-teal-600 dark:hover:text-teal-400 transition-all"
              >
                <SendHorizontal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                Telegram
              </a>
            )}
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Your Name <span className="text-teal-600 dark:text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Johnson"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] focus:border-teal-500 text-xs text-slate-900 dark:text-[#E2E8F0] outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Your Email <span className="text-teal-600 dark:text-teal-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] focus:border-teal-500 text-xs text-slate-900 dark:text-[#E2E8F0] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Software Engineering Project / Hiring Inquiry"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] focus:border-teal-500 text-xs text-slate-900 dark:text-[#E2E8F0] outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Message <span className="text-teal-600 dark:text-teal-400">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Geda, I'm reaching out regarding..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07111F] border border-slate-200 dark:border-[#1E3347] focus:border-teal-500 text-xs text-slate-900 dark:text-[#E2E8F0] outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-[#07111F] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <span>Sending message...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Direct Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
