import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  GraduationCap,
  Cpu,
  Server,
  Trophy,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_DATA, TimelineEntry } from '../data/portfolioData';

const TYPE_STYLES: Record<
  TimelineEntry['type'],
  {
    icon: React.FC<{ className?: string }>;
    badge: string;
    dot: string;
    ring: string;
    accentBar: string;
    checkColor: string;
    orgColor: string;
  }
> = {
  Education: {
    icon: GraduationCap,
    badge: 'bg-sky-50 text-sky-800 border-sky-200',
    dot: 'bg-sky-600',
    ring: 'ring-sky-100',
    accentBar: 'bg-sky-600',
    checkColor: 'text-sky-600',
    orgColor: 'text-sky-800',
  },
  Training: {
    icon: Cpu,
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-600',
    ring: 'ring-emerald-100',
    accentBar: 'bg-emerald-600',
    checkColor: 'text-emerald-600',
    orgColor: 'text-emerald-800',
  },
  Visit: {
    icon: Server,
    badge: 'bg-teal-50 text-[#0F4C5C] border-teal-200',
    dot: 'bg-[#0F4C5C]',
    ring: 'ring-teal-100',
    accentBar: 'bg-[#0F4C5C]',
    checkColor: 'text-[#0F4C5C]',
    orgColor: 'text-[#0F4C5C]',
  },
  Hackathon: {
    icon: Trophy,
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-600',
    ring: 'ring-amber-100',
    accentBar: 'bg-amber-600',
    checkColor: 'text-amber-600',
    orgColor: 'text-amber-800',
  },
};

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 bg-white border-b border-[#E6E4DD] overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="pb-8 border-b border-[#E6E4DD] mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#787872]">
              03 — Experience &amp; Education
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141413]">
              Academic, Industrial &amp; Hackathon Record
            </h2>
          </div>

          {/* Quick Color-Coded Legend */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800">
              <GraduationCap className="w-3 h-3" /> Education
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
              <Cpu className="w-3 h-3" /> Bosch I4.0
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F4C5C]">
              <Server className="w-3 h-3" /> IISc SERC
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
              <Trophy className="w-3 h-3" /> Hackathons
            </span>
          </div>
        </motion.div>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-7">
          {/* Static Background Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[#E6E4DD] rounded-full"
          />

          {/* Scroll-Animated Progress Fill Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-sky-600 via-emerald-600 to-amber-600 rounded-full"
          />

          {PORTFOLIO_DATA.timeline.map((entry, idx) => {
            const style = TYPE_STYLES[entry.type];
            const Icon = style.icon;

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="relative group"
              >
                {/* Animated Milestone Node on Spine */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[37px] top-6 w-3.5 h-3.5 rounded-full ${style.dot} ring-4 ${style.ring} border-2 border-white transition-transform duration-300 group-hover:scale-125`}
                />

                {/* Elevated Interactive Card */}
                <div className="relative rounded-xl border border-[#E6E4DD] bg-[#FAF9F6]/60 hover:bg-white p-5 sm:p-6 shadow-[0_2px_14px_-4px_rgba(20,20,19,0.05)] hover:shadow-[0_16px_34px_-10px_rgba(15,76,92,0.14)] hover:border-[#0F4C5C]/30 transition-all duration-300 overflow-hidden">
                  {/* Crisp Left Color Accent Stripe */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 ${style.accentBar} opacity-80 group-hover:opacity-100 transition-opacity`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-105 ${style.badge}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-semibold uppercase tracking-wider ${style.badge}`}
                          >
                            {entry.type}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-[#787872]">
                            <MapPin className="w-3 h-3" />
                            <span>{entry.location}</span>
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-semibold text-[#141413] group-hover:text-[#0F4C5C] transition-colors">
                          {entry.title}
                        </h3>
                        <div className={`mt-0.5 text-sm font-medium ${style.orgColor}`}>
                          {entry.organization}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E6E4DD] text-xs font-mono font-medium text-[#52524E] shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-[#0F4C5C]" />
                      <span>{entry.period}</span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm text-[#52524E] leading-relaxed">
                    {entry.summary}
                  </p>

                  <ul className="mt-3.5 space-y-2">
                    {entry.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#141413] bg-white/90 px-3.5 py-2 rounded-lg border border-[#E6E4DD] flex items-start gap-2.5"
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${style.checkColor}`} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
