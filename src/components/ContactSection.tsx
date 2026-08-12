import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, CheckCircle2, Copy, Sparkles, MapPin, Briefcase, SendHorizontal } from 'lucide-react';

interface ContactSectionProps {
  onShowToast: (title: string, message?: string, type?: 'success' | 'info') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const directEmail = 'aitips68@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    onShowToast('Email Copied', `${directEmail} copied to clipboard!`, 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onShowToast(
        'Message Received!',
        'Thank you for reaching out, Geda will reply shortly.',
        'success'
      );
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 dark:bg-emerald-800/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C29B38]/40 dark:border-[#E2BF65]/35 bg-[#F4ECC8] dark:bg-[#07261D] text-[#8F6E20] dark:text-[#E2BF65] text-xs font-mono font-semibold tracking-widest uppercase mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>GET IN TOUCH</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#08241C] dark:text-[#F3EFE3] mb-3">
          Let&apos;s Build <span className="text-[#A07C2E] dark:text-[#E2BF65]">Something Together</span>
        </h2>

        <p className="text-base text-[#51635C] dark:text-[#94ABA1] max-w-2xl leading-relaxed font-medium">
          Have a project idea, collaboration opportunity, or engineering opening? I&apos;d love to hear from you.
        </p>
      </motion.div>

      {/* Two Column Layout: Direct Details + Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info & Socials (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Email Copy Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] shadow-xs">
            <h3 className="text-base font-bold text-[#08241C] dark:text-[#F3EFE3] mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#A07C2E] dark:text-[#E2BF65]" />
              Direct Email
            </h3>
            <p className="text-xs text-[#51635C] dark:text-[#94ABA1] leading-relaxed mb-4">
              Feel free to email me directly for job opportunities, inquiries, or projects.
            </p>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32]">
              <span className="text-xs sm:text-sm font-mono font-medium text-[#08241C] dark:text-[#E2BF65] truncate">
                {directEmail}
              </span>
              <button
                onClick={handleCopyEmail}
                className="ml-2 p-2 rounded-lg bg-[#F4ECC8] dark:bg-[#07261D] hover:bg-[#EBDFA8] dark:hover:bg-[#0A3327] text-[#8F6E20] dark:text-[#E2BF65] transition-colors cursor-pointer shrink-0"
                title="Copy email to clipboard"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Location & Status Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] space-y-4 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#F4ECC8] dark:bg-[#031812] text-[#8F6E20] dark:text-[#E2BF65] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#51635C] dark:text-[#94ABA1]">Location</h4>
                <p className="text-sm font-semibold text-[#08241C] dark:text-[#F3EFE3] mt-0.5">Ethiopia 🇪🇹</p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#E6DFCE] dark:border-[#0F3F32]">
              <div className="p-2.5 rounded-xl bg-[#F4ECC8] dark:bg-[#031812] text-[#8F6E20] dark:text-[#E2BF65] shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#51635C] dark:text-[#94ABA1]">Availability</h4>
                <p className="text-sm font-semibold text-[#08241C] dark:text-[#F3EFE3] mt-0.5">Software Engineering Roles & Client Work</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] shadow-xs">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#51635C] dark:text-[#94ABA1] mb-3">
              Social Profiles
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://github.com/Gedy12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors text-xs font-semibold"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://t.me/Gedy12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors text-xs font-semibold"
              >
                <SendHorizontal className="w-4 h-4 text-[#0088cc]" />
                Telegram
              </a>
              <a
                href="https://linkedin.com/in/gedamulatu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#E6DFCE] dark:border-[#0F3F32] hover:border-[#C29B38]/50 text-[#08241C] dark:text-[#F3EFE3] hover:text-[#A07C2E] dark:hover:text-[#E2BF65] transition-colors text-xs font-semibold"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Form (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#07261D] border border-[#E6DFCE] dark:border-[#0F3F32] p-6 sm:p-8 shadow-xs"
        >
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#F4ECC8] dark:bg-[#031812] border border-[#C29B38]/30 flex items-center justify-center text-[#8F6E20] dark:text-[#E2BF65] mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#08241C] dark:text-[#F3EFE3]">Message Sent Successfully!</h3>
              <p className="text-sm text-[#51635C] dark:text-[#94ABA1] max-w-md mx-auto">
                Thank you for reaching out. Geda has received your message and will respond as soon as possible.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-[#08241C] hover:bg-[#0C3B2E] dark:bg-[#E2BF65] dark:hover:bg-[#D4B354] text-[#F3EFE3] dark:text-[#031812] text-xs font-semibold transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-bold text-[#08241C] dark:text-[#F3EFE3] mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs text-[#51635C] dark:text-[#94ABA1] mb-4">
                Fill out the form below to initiate contact directly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-[#08241C] dark:text-[#E2BF65] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Johnson"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#DCD4C0] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] placeholder-[#70867D] dark:placeholder-[#607A6F] text-xs focus:outline-hidden focus:border-[#C29B38] dark:focus:border-[#E2BF65] transition-colors"
                  />
                  {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-[#08241C] dark:text-[#E2BF65] mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#DCD4C0] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] placeholder-[#70867D] dark:placeholder-[#607A6F] text-xs focus:outline-hidden focus:border-[#C29B38] dark:focus:border-[#E2BF65] transition-colors"
                  />
                  {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-[#08241C] dark:text-[#E2BF65] mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Software Engineering Inquiry / Project Idea"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#DCD4C0] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] placeholder-[#70867D] dark:placeholder-[#607A6F] text-xs focus:outline-hidden focus:border-[#C29B38] dark:focus:border-[#E2BF65] transition-colors"
                />
                {errors.subject && <p className="text-[11px] text-rose-500 mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-[#08241C] dark:text-[#E2BF65] mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, timeline, or engineering opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F2] dark:bg-[#031812] border border-[#DCD4C0] dark:border-[#0F3F32] text-[#08241C] dark:text-[#F3EFE3] placeholder-[#70867D] dark:placeholder-[#607A6F] text-xs focus:outline-hidden focus:border-[#C29B38] dark:focus:border-[#E2BF65] transition-colors resize-none"
                ></textarea>
                {errors.message && <p className="text-[11px] text-rose-500 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#08241C] hover:bg-[#0C3B2E] dark:bg-[#E2BF65] dark:hover:bg-[#D4B354] text-[#F3EFE3] dark:text-[#031812] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
