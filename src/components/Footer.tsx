import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { personal, projects } = PORTFOLIO_DATA;

  return (
    <footer className="bg-[#F7F9FB] dark:bg-[#0B1118] text-[#475569] dark:text-slate-400 py-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-slate-800">
          <div>
            <div className="text-base font-bold text-[#0F172A] dark:text-white">
              Vinayprakash<span className="text-[#2C6585] dark:text-[#60A5CA]">.</span>
            </div>
            <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              Full-Stack Engineering · Explainable AI · n8n Automation · FinTech Security ({projects.length} Shipped Projects)
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href={`mailto:${personal.email}`}
              className="text-[#0F172A] dark:text-slate-200 hover:text-[#2C6585] dark:hover:text-[#60A5CA] transition-colors"
            >
              {personal.email}
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-200 hover:border-[#2C6585] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-500">
          <span>© {new Date().getFullYear()} VINAYPRAKASH. All rights reserved.</span>
          <span>Built with React, TypeScript &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};
