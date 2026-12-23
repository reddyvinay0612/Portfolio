import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="py-20 bg-[#F7F9FB] dark:bg-[#0F172A]/60 border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start"
        >
          {/* Upright Clean Headshot */}
          <div className="md:col-span-4 flex justify-start">
            <div className="w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900">
              <img
                src={profileImg}
                alt="Vinayprakash"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Bio & Structured Facts */}
          <div className="md:col-span-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
              About
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
              Engineering practical software from model to workflow
            </h2>

            <div className="mt-4 space-y-3.5 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              {personal.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Metadata Grid */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-[#E2E8F0] dark:border-slate-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Location
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#0F172A] dark:text-slate-100">
                  {personal.location}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-[#E2E8F0] dark:border-slate-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Direct Email
                </div>
                <a
                  href={`mailto:${personal.email}`}
                  className="mt-0.5 block text-sm font-medium text-[#2C6585] dark:text-[#60A5CA] hover:underline truncate"
                >
                  {personal.email}
                </a>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-[#E2E8F0] dark:border-slate-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Degree &amp; GPA
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#0F172A] dark:text-slate-100">
                  B.E. CS &amp; Design · {personal.gpa}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-[#E2E8F0] dark:border-slate-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Spoken Languages
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#0F172A] dark:text-slate-100">
                  {personal.spokenLanguages.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
