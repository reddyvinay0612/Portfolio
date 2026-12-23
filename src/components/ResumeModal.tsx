import React, { useEffect } from 'react';
import { X, Download, FileText, ExternalLink, Mail, Phone, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { personal } = PORTFOLIO_DATA;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vinayprakash Resume PDF"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB] dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#EEF5F9] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 flex items-center justify-center text-[#2C6585] dark:text-[#60A5CA]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white leading-tight">
                Vinayprakash — Resume
              </h2>
              <p className="text-xs font-mono text-[#64748B] dark:text-slate-400">
                VINAYPRAKASH_Resume.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2C6585] text-[#0F172A] dark:text-slate-100 text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Tab</span>
            </a>

            <a
              href="/resume.pdf"
              download="Vinayprakash_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#2C6585] hover:bg-[#1E4B63] text-white text-xs font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-lg text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 w-full bg-slate-100 dark:bg-slate-950 p-2 sm:p-3 overflow-hidden">
          <div className="w-full h-full rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-white">
            <object
              data="/resume.pdf#view=FitH"
              type="application/pdf"
              className="w-full h-full"
            >
              <iframe
                src="/resume.pdf#view=FitH"
                title="Vinayprakash Resume"
                className="w-full h-full border-0"
              >
                <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                  <FileText className="w-10 h-10 text-[#2C6585] mb-3" />
                  <p className="text-sm font-medium text-[#0F172A] mb-3">
                    Your browser does not support inline PDF previews.
                  </p>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#2C6585] text-white text-xs font-medium"
                  >
                    Open Resume PDF
                  </a>
                </div>
              </iframe>
            </object>
          </div>
        </div>

        {/* Footer Links */}
        <div className="px-5 py-2.5 border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#64748B] dark:text-slate-400">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-[#2C6585] dark:hover:text-[#60A5CA] flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personal.email}</span>
            </a>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>{personal.phone}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2C6585] dark:hover:text-[#60A5CA] flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2C6585] dark:hover:text-[#60A5CA] flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
