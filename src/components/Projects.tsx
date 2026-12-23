import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, X, CheckCircle2, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';

const CATEGORIES = ['All', 'n8n Automation', 'ML & XAI', 'Full-Stack & AI'] as const;

const ProjectPreviewVisual: React.FC<{ project: Project }> = ({ project }) => {
  const nodesMap: Record<Project['diagramType'], [string, string, string]> = {
    'n8n-gym': ['Form / Cron', 'n8n (7 Flows)', 'WhatsApp + Sheets'],
    'n8n-hotel': ['QR Scan', 'Node Proxy + n8n', 'Kitchen & Billing'],
    camps: ['CIE + Attendance', 'XGBoost + SMOTE', 'TreeSHAP Alerts'],
    housing: ['13.3k Records', 'FastAPI + XGBoost', 'SHAP + GIS Map'],
    ecowatt: ['Load Stream', 'CNN-LSTM', 'Anomaly Alerts'],
    fintech: ['Session Signal', 'Behavior Check', 'Pre-Transfer Hold'],
    skin: ['Facial ROI', 'Keras CNN', 'Flask Regimen'],
    'resource-hub': ['Auth + Upload', 'SQL Store', 'AI Tutor Bot'],
  };

  const [left, mid, right] = nodesMap[project.diagramType];

  return (
    <div className="relative w-full h-32 rounded-xl bg-[#F7F9FB] dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700/80 px-4 flex items-center justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Minimal 3-node architecture flow */}
      <div className="relative z-10 w-full flex items-center justify-between gap-2 text-[11px] font-mono">
        <span className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-200 truncate">
          {left}
        </span>
        <span className="h-[1px] flex-1 bg-[#CBD5E1] dark:bg-slate-600 relative min-w-[12px]" />
        <span className="px-2.5 py-1.5 rounded-lg bg-[#EEF5F9] dark:bg-[#2C6585]/30 border border-[#2C6585]/30 text-[#1E4B63] dark:text-[#7CC4E8] font-semibold truncate">
          {mid}
        </span>
        <span className="h-[1px] flex-1 bg-[#CBD5E1] dark:bg-slate-600 relative min-w-[12px]" />
        <span className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-200 truncate">
          {right}
        </span>
      </div>
    </div>
  );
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
    <section
      id="projects"
      className="py-20 bg-white dark:bg-[#0B1118] border-b border-[#E2E8F0] dark:border-slate-800/90"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#2C6585] dark:text-[#60A5CA] font-semibold">
              Selected Work
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
              Engineering Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569] dark:text-slate-400 max-w-xl">
              Production n8n workflow systems, explainable ML pipelines, and full-stack web applications.
            </p>
          </div>

          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585] ${
                    active
                      ? 'bg-[#2C6585] text-white'
                      : 'bg-[#F7F9FB] dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-[#475569] dark:text-slate-300 hover:border-[#2C6585]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
              className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 sm:p-6 flex flex-col justify-between hover:border-[#2C6585]/60 transition-colors"
            >
              <div>
                {/* Crisp Architecture Preview */}
                <ProjectPreviewVisual project={project} />

                {/* Meta Row */}
                <div className="mt-4 flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#2C6585] dark:text-[#60A5CA] font-semibold">
                    {project.category}
                  </span>
                  <span className="text-[#64748B] dark:text-slate-400">{project.period}</span>
                </div>

                {/* Title + Metric Pill */}
                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#EEF5F9] dark:bg-[#2C6585]/25 border border-[#CBD5E1] dark:border-[#2C6585]/40 text-[#1E4B63] dark:text-[#7CC4E8] text-[11px] font-mono font-semibold">
                    {project.metricPill}
                  </span>
                </div>

                {/* Summary */}
                <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Max 4 Tech Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-[#F7F9FB] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[11px] font-mono text-[#475569] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2C6585] dark:text-[#60A5CA] hover:text-[#1E4B63] dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6585] rounded"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:border-[#2C6585] text-xs font-medium text-[#0F172A] dark:text-slate-200 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#64748B] dark:text-slate-500">
                    Hackathon Build
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl h-full bg-white dark:bg-[#0B1118] border-l border-[#E2E8F0] dark:border-slate-800 overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0] dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-[#2C6585] dark:text-[#60A5CA] font-semibold">
                        {selectedProject.category}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-[#64748B] dark:text-slate-400">
                        {selectedProject.period}
                      </span>
                      {selectedProject.role && (
                        <>
                          <span className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-[#64748B] dark:text-slate-400">
                            {selectedProject.role}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="p-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Problem */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                {/* Architecture / Solution */}
                <div className="mt-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold">
                    Architecture &amp; Solution
                  </h4>
                  <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>

                {/* Technical Highlights */}
                <div className="mt-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold mb-2.5">
                    Technical Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-slate-200 bg-[#F7F9FB] dark:bg-slate-900 p-3 rounded-xl border border-[#E2E8F0] dark:border-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2C6585] dark:text-[#60A5CA] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Tech Stack</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#EEF5F9] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-mono text-[#1E4B63] dark:text-[#7CC4E8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="mt-8 pt-5 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-3">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2C6585] hover:bg-[#1E4B63] text-white text-sm font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#64748B] dark:text-slate-400">
                    National Hackathon Prototype
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-sm font-medium text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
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
