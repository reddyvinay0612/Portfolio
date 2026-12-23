import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Copy, Check, Loader2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMsg = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/vinayprakashvg@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: `Portfolio Inquiry from ${trimmedName}: ${formData.subject.trim() || 'General'}`,
          message: trimmedMsg,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok || result.success === 'true' || result.success === true) {
        setSubmitted(true);
      } else {
        throw new Error(result.message || 'Unable to send message automatically.');
      }
    } catch {
      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
        formData.subject.trim() || `Portfolio Inquiry from ${trimmedName}`
      )}&body=${encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMsg}`
      )}`;
      window.open(mailtoUrl, '_blank');
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-[#0B1118] border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
            Contact
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
            Get in Touch
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-xl">
            Open to Software Engineering, AI/ML, and Automation internship roles or technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-900/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 flex items-center justify-center text-[#2C6585] dark:text-[#60A5CA] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    Email
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-semibold text-[#0F172A] dark:text-white hover:text-[#2C6585] dark:hover:text-[#60A5CA] truncate block"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[#475569] dark:text-slate-300 hover:border-[#2C6585] transition-colors shrink-0"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-900/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 flex items-center justify-center text-[#2C6585] dark:text-[#60A5CA] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:${personal.phone}`}
                    className="text-sm font-semibold text-[#0F172A] dark:text-white hover:text-[#2C6585] dark:hover:text-[#60A5CA]"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[#475569] dark:text-slate-300 hover:border-[#2C6585] transition-colors shrink-0"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-900/70 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 flex items-center justify-center text-[#2C6585] dark:text-[#60A5CA] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Location
                </div>
                <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {personal.location}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-900/70 flex items-center justify-between gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Profiles
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#2C6585] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#2C6585] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB]/60 dark:bg-slate-900/70 p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center flex flex-col items-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#EEF5F9] dark:bg-[#2C6585]/30 border border-[#2C6585]/30 flex items-center justify-center text-[#2C6585] dark:text-[#60A5CA]">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">
                  Message sent
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 max-w-md">
                  Thanks, <span className="font-medium text-[#0F172A] dark:text-white">{formData.name}</span>. Your message was dispatched to{' '}
                  <span className="font-mono text-xs">{personal.email}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-[#0F172A] dark:text-white hover:border-[#2C6585] transition-colors"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={`mailto:${personal.email}?subject=${encodeURIComponent(
                      formData.subject || 'Follow up on inquiry'
                    )}&body=${encodeURIComponent(formData.message)}`}
                    className="px-4 py-2 rounded-lg bg-[#2C6585] hover:bg-[#1E4B63] text-white text-xs font-medium transition-colors"
                  >
                    Open in Email Client
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#0F172A] dark:text-slate-200 mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2C6585] focus:ring-1 focus:ring-[#2C6585]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#0F172A] dark:text-slate-200 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2C6585] focus:ring-1 focus:ring-[#2C6585]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#0F172A] dark:text-slate-200 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Internship opportunity / Project collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2C6585] focus:ring-1 focus:ring-[#2C6585]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#0F172A] dark:text-slate-200 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Share a brief note about the role or project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2C6585] focus:ring-1 focus:ring-[#2C6585] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#2C6585] hover:bg-[#1E4B63] disabled:opacity-70 text-white text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585] focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
