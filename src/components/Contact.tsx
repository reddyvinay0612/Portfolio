import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Loader2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
          _subject: `Portfolio Inquiry from ${trimmedName}`,
          message: trimmedMsg,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok || result.success === 'true' || result.success === true) {
        setSubmitted(true);
      } else {
        throw new Error('Dispatch failed');
      }
    } catch {
      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${trimmedName}`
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
    <section id="contact" className="py-20 bg-white border-b border-[#E6E4DD]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
              05 — Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141413]">
              Let’s work together
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#52524E] leading-relaxed">
              Available for Software Development &amp; AI/ML Technical Internships, automation engineering, and product builds.
            </p>

            <div className="mt-8 border-t border-[#E6E4DD] divide-y divide-[#E6E4DD] text-sm">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#787872]">
                    Email
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-[#141413] font-medium hover:text-[#0F4C5C] transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#E6E4DD] text-xs font-mono text-[#52524E] hover:border-[#141413] hover:text-[#141413] transition-colors"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#0F4C5C]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#787872]">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:${personal.phone}`}
                    className="text-[#141413] font-medium hover:text-[#0F4C5C] transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>
                <span className="font-mono text-xs text-[#787872]">{personal.location}</span>
              </div>

              <div className="py-3.5 flex items-center gap-6">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimal Form */}
          <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#E6E4DD] rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 space-y-3">
                <h3 className="font-serif text-2xl text-[#141413]">Message sent.</h3>
                <p className="text-sm text-[#52524E]">
                  Thanks, {formData.name}. Your message has been sent to {personal.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-2 px-4 py-2 rounded-md border border-[#D4D1C7] bg-white text-xs font-medium text-[#141413]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <p role="alert" className="text-xs text-red-700 font-medium">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#787872] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#D4D1C7] text-sm text-[#141413] placeholder:text-[#9A9992] focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#787872] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#D4D1C7] text-sm text-[#141413] placeholder:text-[#9A9992] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[#787872] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Write a note about the role or project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#D4D1C7] text-sm text-[#141413] placeholder:text-[#9A9992] focus:outline-none focus:border-[#141413] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#141413] hover:bg-[#0F4C5C] disabled:opacity-60 text-[#FAF9F6] text-sm font-medium transition-colors"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
