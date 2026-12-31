import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_DATA, Experience } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceSectionProps {
  embedded?: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ embedded = false }) => {
  // Collapsed by default for a clean 10-second scan
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id={embedded ? undefined : 'experience'} className={embedded ? '' : 'pt-14 sm:pt-20'}>
      {!embedded && (
        <div className="flex flex-col items-start gap-1.5 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Production Track Record</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-zinc-900 dark:text-zinc-50">
            Experience
          </h2>
        </div>
      )}

      <div className="space-y-4">
        {PORTFOLIO_DATA.experiences.map((exp: Experience, index: number) => {
          const isExpanded = expandedIndices.includes(index);

          return (
            <SpotlightCard
              key={`${exp.company}-${exp.period}`}
              className="p-5 sm:p-6"
              spotlightColor="rgba(59, 130, 246, 0.10)"
            >
              {/* Header Row */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {exp.title}
                    </h3>
                    <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {exp.company}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-zinc-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-zinc-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => toggleExpand(index)}
                  type="button"
                  className="inline-flex min-h-[38px] items-center gap-1.5 self-start sm:self-auto rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? 'Hide Details' : 'Architecture & Impact'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-blue-500' : 'text-zinc-400'
                    }`}
                  />
                </button>
              </div>

              {/* Crisp 1-2 line summary */}
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {exp.summary}
              </p>

              {/* Top 3 Highlight Chips + Tech Stack */}
              <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                {exp.impactTags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-emerald-500/20 bg-emerald-500/[0.06] px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/30 dark:text-emerald-300"
                  >
                    {tag}
                  </span>
                ))}
                {exp.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800/70 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Expandable Deep Specs */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/40">
                      <div className="flex items-center gap-1.5 font-mono font-semibold text-blue-600 dark:text-blue-400">
                        <Terminal className="h-3.5 w-3.5" />
                        <span>ARCHITECTURE &amp; KEY DELIVERABLES</span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-lg border border-zinc-200/70 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            System Design
                          </span>
                          <p className="mt-1 text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                            {exp.architecturalBreakdown.systemDesign}
                          </p>
                        </div>
                        <div className="rounded-lg border border-zinc-200/70 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            Scaling Metric
                          </span>
                          <p className="mt-1 text-xs font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                            {exp.architecturalBreakdown.scalingMetric}
                          </p>
                        </div>
                        <div className="rounded-lg border border-zinc-200/70 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Key Deliverable
                          </span>
                          <p className="mt-1 text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                            {exp.architecturalBreakdown.keyDeliverable}
                          </p>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
};
