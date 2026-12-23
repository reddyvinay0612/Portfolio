import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF9F6] py-8 text-xs text-[#787872]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} {PORTFOLIO_DATA.personal.displayName}. Built in React &amp; TypeScript.</span>
        <div className="flex items-center gap-5 font-mono">
          <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="hover:text-[#141413] transition-colors">
            {PORTFOLIO_DATA.personal.email}
          </a>
          <a href="#top" className="hover:text-[#141413] transition-colors">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
