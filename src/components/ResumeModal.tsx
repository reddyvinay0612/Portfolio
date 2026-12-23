import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vinayprakash Resume PDF"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-[#141413]/65 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF9F6] rounded-lg border border-[#E6E4DD] max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E6E4DD] bg-white">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#0F4C5C]" />
            <span className="text-sm font-semibold text-[#141413]">
              VINAYPRAKASH_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D4D1C7] text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Tab</span>
            </a>

            <a
              href="/resume.pdf"
              download="Vinayprakash_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#141413] hover:bg-[#0F4C5C] text-[#FAF9F6] text-xs font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-1.5 rounded-md text-[#52524E] hover:text-[#141413] hover:bg-[#F2F0EA] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 w-full bg-[#ECEAE4] p-2 sm:p-3 overflow-hidden">
          <object
            data="/resume.pdf#view=FitH"
            type="application/pdf"
            className="w-full h-full rounded border border-[#D4D1C7] bg-white"
          >
            <iframe
              src="/resume.pdf#view=FitH"
              title="Vinayprakash Resume"
              className="w-full h-full border-0 rounded bg-white"
            >
              <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                <p className="text-sm text-[#141413] mb-3">
                  Inline PDF preview is unavailable in this browser.
                </p>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-[#141413] text-white text-xs font-medium"
                >
                  Open Resume PDF
                </a>
              </div>
            </iframe>
          </object>
        </div>
      </div>
    </div>
  );
};
