import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-white dark:bg-[#0B1118] border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
            Capabilities
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-xl">
            Languages, frameworks, automation tooling, and machine learning libraries used across shipped projects.
          </p>
        </div>

        {/* 3x2 Categorized Matrix of Flat Pill Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PORTFOLIO_DATA.skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F7F9FB]/60 dark:bg-slate-900/60 p-5"
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#0F172A] dark:text-white font-semibold pb-3 border-b border-[#E2E8F0] dark:border-slate-800">
                {group.title}
              </h3>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#0F172A] dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
