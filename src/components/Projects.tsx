import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';

const CATEGORIES = ['All', 'n8n Automation', 'ML & XAI', 'Full-Stack & AI'] as const;

const CATEGORY_BADGES: Record<Project['category'], string> = {
  'n8n Automation': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'ML & XAI': 'bg-sky-50 text-sky-800 border-sky-200',
  'Full-Stack & AI': 'bg-amber-50 text-amber-800 border-amber-200',
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 bg-white border-b border-[#E6E4DD]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Section Header + Clean Text Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E6E4DD] mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
              01 — Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141413]">
              Engineering Projects
            </h2>
          </div>

          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap items-center gap-5 text-sm">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`pb-1 transition-colors border-b ${
                    active
                      ? 'border-[#141413] text-[#141413] font-semibold'
                      : 'border-transparent text-[#787872] hover:text-[#141413]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Visual Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E6E4DD] rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_2px_16px_-4px_rgba(20,20,19,0.06)] hover:shadow-[0_18px_38px_-12px_rgba(15,76,92,0.18)] hover:-translate-y-1 hover:border-[#0F4C5C]/40 transition-all duration-300"
            >
              <div>
                {/* Project Preview Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} case study`}
                  className="block w-full aspect-[16/9] overflow-hidden bg-[#0F172A] border-b border-[#E6E4DD] cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                {/* Project Body */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={`px-2.5 py-0.5 rounded-full border font-medium ${CATEGORY_BADGES[project.category]}`}>
                      {String(idx + 1).padStart(2, '0')} · {project.category}
                    </span>
                    <span className="text-[#0F4C5C] font-semibold">{project.metricPill}</span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left text-lg sm:text-xl font-semibold text-[#141413] group-hover:text-[#0F4C5C] transition-colors leading-snug"
                    >
                      {project.title}
                    </button>
                  </div>

                  <p className="mt-2 text-sm text-[#52524E] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Top 2 Highlights */}
                  <ul className="mt-3.5 space-y-1.5">
                    {project.highlights.slice(0, 2).map((hl, hIdx) => (
                      <li key={hIdx} className="text-xs text-[#52524E] flex items-start gap-2 leading-relaxed">
                        <span className="text-[#0F4C5C] shrink-0">—</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Clean Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E4DD] font-mono text-[11px] text-[#52524E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-[#E6E4DD] bg-[#FAF9F6] flex items-center justify-between text-xs font-medium">
                <span className="font-mono text-[#787872]">{project.period}</span>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-[#141413] hover:text-[#0F4C5C] underline underline-offset-4 transition-colors"
                  >
                    Case Study
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#52524E] hover:text-[#141413] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] bg-[#141413]/45 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl h-full bg-[#FAF9F6] border-l border-[#E6E4DD] overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E4DD]">
                  <div>
                    <div className="font-mono text-xs text-[#787872]">
                      {selectedProject.category} · {selectedProject.period}
                      {selectedProject.role ? ` · ${selectedProject.role}` : ''}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-[#141413]">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="p-2 rounded-md border border-[#E6E4DD] bg-white text-[#52524E] hover:text-[#141413]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Full Preview Image inside Case Study */}
                <div className="mt-5 aspect-[16/9] rounded-lg overflow-hidden border border-[#E6E4DD] bg-white">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#787872]">
                    Overview
                  </h4>
                  <p className="mt-1.5 text-sm text-[#52524E] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#787872]">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm text-[#52524E] leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#787872]">
                    Architecture &amp; Solution
                  </h4>
                  <p className="mt-1.5 text-sm text-[#52524E] leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#787872] mb-2.5">
                    Key Technical Details
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#141413] bg-white p-3 rounded-md border border-[#E6E4DD]"
                      >
                        <Check className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#787872] mb-2">
                    Stack
                  </h4>
                  <p className="font-mono text-xs text-[#141413]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E6E4DD] flex items-center justify-between gap-3">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#141413] hover:bg-[#0F4C5C] text-[#FAF9F6] text-sm font-medium transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#787872]">
                    National Hackathon Prototype
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-md border border-[#D4D1C7] bg-white text-sm font-medium text-[#141413]"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
