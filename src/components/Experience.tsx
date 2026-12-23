import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white border-b border-[#E6E4DD]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-[#E6E4DD]">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
            03 — Experience &amp; Education
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413]">
            Academic, Industrial &amp; Hackathon Record
          </h2>
        </div>

        <div className="divide-y divide-[#E6E4DD]">
          {PORTFOLIO_DATA.timeline.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              {/* Left Ledger Column */}
              <div className="md:col-span-4">
                <div className="font-mono text-xs uppercase tracking-wider text-[#0F4C5C] font-medium">
                  {entry.type}
                </div>
                <div className="mt-1 font-mono text-xs text-[#787872]">{entry.period}</div>
                <div className="mt-0.5 text-xs text-[#787872]">{entry.location}</div>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-8">
                <h3 className="text-lg font-semibold text-[#141413]">{entry.title}</h3>
                <div className="mt-0.5 text-sm font-medium text-[#52524E]">
                  {entry.organization}
                </div>
                <p className="mt-2.5 text-sm text-[#52524E] leading-relaxed">
                  {entry.summary}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {entry.details.map((detail, i) => (
                    <li key={i} className="text-sm text-[#52524E] flex items-start gap-2.5">
                      <span className="text-[#787872] select-none">—</span>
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
