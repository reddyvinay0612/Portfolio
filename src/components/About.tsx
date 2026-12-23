import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { personal, skillGroups } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 bg-[#FAF9F6] border-b border-[#E6E4DD]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Left Column: Background & Quick Facts */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
              02 — About &amp; Stack
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413]">
              Engineering with clarity and measurable impact
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-[#52524E] leading-relaxed">
              {personal.aboutParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <dl className="mt-8 border-t border-[#E6E4DD] divide-y divide-[#E6E4DD] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#787872]">Location</dt>
                <dd className="text-[#141413] font-medium text-right">{personal.location}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#787872]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-[#0F4C5C] font-medium hover:underline"
                  >
                    {personal.email}
                  </a>
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#787872]">GPA</dt>
                <dd className="text-[#141413] font-medium">{personal.gpa} (No backlogs)</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#787872]">Languages</dt>
                <dd className="text-[#141413] font-medium">{personal.spokenLanguages.join(', ')}</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Clean Definition-List Skills Matrix */}
          <div className="lg:col-span-7">
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872] mb-4">
              Technical Capabilities
            </h3>

            <div className="bg-white border border-[#E6E4DD] rounded-lg divide-y divide-[#E6E4DD]">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="p-4 sm:px-5 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-4 text-xs font-mono font-medium uppercase tracking-wider text-[#141413]">
                    {group.title}
                  </div>
                  <div className="sm:col-span-8 text-sm text-[#52524E] leading-relaxed">
                    {group.skills.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
