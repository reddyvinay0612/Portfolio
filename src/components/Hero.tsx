import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="top" className="border-b border-[#E6E4DD] bg-[#FAF9F6]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start"
        >
          {/* Left Editorial Column */}
          <div className="md:col-span-8">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872] mb-5">
              {personal.location} — B.E. CS &amp; Design ’27
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-[54px] font-normal leading-[1.08] tracking-[-0.02em] text-[#141413]">
              Software engineer building full-stack apps,{' '}
              <span className="italic text-[#0F4C5C]">explainable AI</span>, and{' '}
              <span className="italic text-[#0F4C5C]">n8n</span> automations.
            </h1>

            <p className="mt-6 text-base sm:text-[17px] text-[#52524E] leading-relaxed max-w-2xl">
              I’m <strong className="font-semibold text-[#141413]">Vinayprakash</strong>, a final-year engineering student at PESITM Shivamogga. I build practical software end-to-end — from React and Node.js interfaces to FastAPI/Flask backends, XGBoost &amp; PyTorch models, and event-driven business workflows.
            </p>

            {/* Clean Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#141413] hover:bg-[#0F4C5C] text-[#FAF9F6] text-sm font-medium transition-colors"
              >
                <span>View Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md border border-[#D4D1C7] bg-white hover:border-[#141413] text-[#141413] text-sm font-medium transition-colors"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 pl-1 text-sm font-medium">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#52524E] hover:text-[#141413] underline-offset-4 hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#52524E] hover:text-[#141413] underline-offset-4 hover:underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="md:col-span-4 flex flex-col md:items-end">
            <figure className="w-56 sm:w-64 md:w-full max-w-[270px] bg-white p-2.5 border border-[#E6E4DD] rounded-xl shadow-[0_16px_40px_-14px_rgba(20,20,19,0.16)]">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-[#F2F0EA]">
                <img
                  src={profileImg}
                  alt="Vinayprakash"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 px-1 flex items-center justify-between text-[11px] font-mono text-[#787872]">
                <span>PESITM · Class of 2027</span>
                <span className="text-[#0F4C5C] font-semibold">GPA {personal.gpa.split('/')[0].trim()}</span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* Grounded Domain Strip */}
        <div className="mt-12 pt-6 border-t border-[#E6E4DD] flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-[#52524E]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>n8n Workflow Automation (13 Flows)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-600" />
            <span>Explainable ML &amp; Computer Vision</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            <span>Full-Stack React, FastAPI &amp; Node.js</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
