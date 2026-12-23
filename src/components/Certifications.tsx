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
    <section
      id="credentials"
      className="py-20 bg-[#F7F9FB] dark:bg-[#0F172A]/60 border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
            Credentials
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
            Certifications &amp; Verified Training
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-xl">
            Click any certificate to inspect the full-resolution document.
          </p>
        </div>

        {/* Clean 3-Column Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 flex flex-col justify-between hover:border-[#2C6585]/60 transition-colors"
            >
              <div>
                {/* Landscape Preview Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View full certificate: ${cert.title}`}
                  className="relative w-full aspect-[1.4/1] rounded-xl overflow-hidden bg-[#F7F9FB] dark:bg-slate-950 border border-[#E2E8F0] dark:border-slate-800 p-1.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585]"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                  />

                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-mono font-medium inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View Full</span>
                    </span>
                  </div>
                </button>

                {/* Metadata */}
                <div className="mt-3.5 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[#2C6585] dark:text-[#60A5CA] font-semibold truncate">
                    {cert.issuer}
                  </span>
                  <span className="text-[#64748B] dark:text-slate-400 shrink-0">
                    {cert.date || cert.period}
                  </span>
                </div>

                <h3 className="mt-1 text-sm font-bold text-[#0F172A] dark:text-white leading-snug line-clamp-2">
                  {cert.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-slate-400">
                <span className="truncate">{cert.verificationBadge}</span>
                {cert.credentialId && (
                  <span className="shrink-0 text-[#0F172A] dark:text-slate-300 font-medium">
                    {cert.credentialId}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Pure Full-Screen Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-sm"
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
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[94vw] max-h-[92vh] flex flex-col items-center"
            >
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[85vh] max-w-[94vw] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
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
