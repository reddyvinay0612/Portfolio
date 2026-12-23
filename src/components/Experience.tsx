import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-[#F7F9FB] dark:bg-[#0F172A]/60 border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
            Background
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
            Experience, Education &amp; Hackathons
          </h2>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-[#E2E8F0] dark:border-slate-800 space-y-8">
          {PORTFOLIO_DATA.timeline.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#2C6585] ring-4 ring-[#F7F9FB] dark:ring-[#0F172A]"
              />

              <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#EEF5F9] dark:bg-[#2C6585]/25 text-[#1E4B63] dark:text-[#7CC4E8] text-[11px] font-mono font-semibold uppercase">
                      {entry.type}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                      {entry.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 shrink-0">
                    {entry.period}
                  </span>
                </div>

                <div className="mt-1 text-sm font-medium text-[#2C6585] dark:text-[#60A5CA]">
                  {entry.organization} · <span className="text-[#64748B] dark:text-slate-400 font-normal">{entry.location}</span>
                </div>

                <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {entry.summary}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {entry.details.map((detail, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 flex items-start gap-2"
                    >
                      <span className="text-[#2C6585] dark:text-[#60A5CA] mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
