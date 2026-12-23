import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const { personal, heroStats } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative bg-white dark:bg-[#0B1118] border-b border-[#E2E8F0] dark:border-slate-800/90 overflow-hidden"
    >
      {/* Subtle hairline dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.45] dark:opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#EEF5F9]/70 to-transparent dark:from-[#2C6585]/10 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF5F9] dark:bg-slate-800/80 border border-[#CBD5E1] dark:border-slate-700 text-[#1E4B63] dark:text-[#7CC4E8] text-xs font-mono font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>{personal.availability}</span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0F172A] dark:text-white">
            {personal.displayName}
            <span className="block mt-2 text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#475569] dark:text-slate-300 leading-[1.25] tracking-[-0.02em]">
              {personal.headline}
            </span>
          </h1>

          {/* Concise Intro */}
          <p className="mt-6 text-base sm:text-lg text-[#475569] dark:text-slate-400 leading-relaxed max-w-2xl">
            B.E. Computer Science &amp; Design student at PESITM Shivamogga, based in{' '}
            <span className="text-[#0F172A] dark:text-slate-200 font-medium">
              {personal.location}
            </span>
            . Focused on shipping reliable web software, calibrated ML models, and automated business workflows.
          </p>

          {/* CTAs + Social Icon Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2C6585] hover:bg-[#1E4B63] text-white text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585] focus-visible:ring-offset-2"
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#2C6585] text-[#0F172A] dark:text-slate-100 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585]"
            >
              <Download className="w-4 h-4 text-[#2C6585] dark:text-[#60A5CA]" />
              <span>Download Resume</span>
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:border-[#2C6585] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:border-[#2C6585] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Compact 3-Stat Strip */}
          <div className="mt-12 pt-8 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#0F172A] dark:text-white font-mono tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
