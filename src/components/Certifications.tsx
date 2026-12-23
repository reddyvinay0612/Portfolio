import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { PORTFOLIO_DATA, Certification } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const certs = PORTFOLIO_DATA.certifications;
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section id="credentials" className="py-20 bg-[#FAF9F6] border-b border-[#E6E4DD]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-[#E6E4DD] mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
              04 — Credentials
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413]">
              Certifications &amp; Verified Training
            </h2>
          </div>
          <p className="text-xs font-mono text-[#787872]">
            Click any certificate to view full size
          </p>
        </div>

        {/* Clean 3-Column Paper Frame Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert) => (
            <article
              key={cert.id}
              className="bg-white border border-[#E6E4DD] rounded-lg p-3.5 flex flex-col justify-between hover:border-[#141413]/40 transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View full certificate: ${cert.title}`}
                  className="relative w-full aspect-[1.4/1] rounded overflow-hidden bg-[#F5F4F0] border border-[#E6E4DD] p-1 group cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                  />
                  <div className="absolute inset-0 bg-[#141413]/0 group-hover:bg-[#141413]/30 transition-colors flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 rounded bg-[#141413] text-[#FAF9F6] text-[11px] font-mono inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3 h-3" />
                      <span>Enlarge</span>
                    </span>
                  </div>
                </button>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-mono text-[#787872]">
                  <span className="truncate text-[#0F4C5C] font-medium">{cert.issuer}</span>
                  <span className="shrink-0">{cert.date || cert.period}</span>
                </div>

                <h3 className="mt-1 text-sm font-semibold text-[#141413] leading-snug line-clamp-2">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#E6E4DD] flex items-center justify-between text-[11px] font-mono text-[#787872]">
                <span className="truncate">{cert.verificationBadge}</span>
                {cert.credentialId && (
                  <span className="shrink-0 text-[#141413]">{cert.credentialId}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Pure Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#141413]/92 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate lightbox"
              className="fixed top-4 right-4 z-[75] w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[94vw] max-h-[92vh] flex flex-col items-center"
            >
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[85vh] max-w-[94vw] w-auto h-auto object-contain rounded shadow-2xl select-none"
              />
              <p className="mt-3 text-xs sm:text-sm font-mono text-white/85 text-center">
                {selectedCert.title} — {selectedCert.issuer}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
