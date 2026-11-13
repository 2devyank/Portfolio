import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  ChevronDown, 
  Terminal, 
  CheckCircle2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { PORTFOLIO_DATA, Experience } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ExperienceSection: React.FC = () => {
  // Allow expanding first item by default for high visual impact
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]);

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="experience" className="pt-16 sm:pt-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-start gap-2 mb-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
          <Briefcase className="h-3.5 w-3.5" />
          <span>Production Track Record</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
          Career Case Studies & Engineering Roles
        </h2>
        <p className="max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Case studies in architecting enterprise integrations, scaling visual design platforms, and engineering fault-tolerant full-stack infrastructure.
        </p>
      </motion.div>

      {/* Case Study Cards Container */}
      <div className="space-y-6">
        {PORTFOLIO_DATA.experiences.map((exp: Experience, index: number) => {
          const isExpanded = expandedIndices.includes(index);

          return (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <SpotlightCard
                className="transition-all duration-300"
                spotlightColor="rgba(59, 130, 246, 0.12)"
              >
                {/* Header Row: Role, Company, Period */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-blue-500/10 px-2.5 py-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                        {exp.company}
                      </span>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 sm:text-xl">
                        {exp.title}
                      </h3>
                      <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {exp.type}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Accordion Toggle CTA Button */}
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => toggleExpand(index)}
                    type="button"
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? 'Hide Specs' : 'Inspect Specs & Bullets'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-blue-500' : 'text-zinc-400'
                      }`}
                    />
                  </motion.button>
                </div>

                {/* Mission Summary: Crisp 2-Sentence Overview */}
                <p className="mt-3.5 text-xs sm:text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {exp.summary}
                </p>

                {/* Key Deliverable & Impact Tags */}
                {exp.impactTags && exp.impactTags.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {exp.impactTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-300"
                      >
                        <Sparkles className="h-3 w-3 text-emerald-500" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Primary Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-zinc-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Expandable Architecture Deep-Dive Accordion */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 space-y-4 rounded-xl border border-blue-500/20 bg-blue-500/[0.02] p-4 sm:p-5 text-xs dark:border-blue-500/20 dark:bg-blue-950/[0.15]">
                        <div className="flex items-center justify-between font-mono font-semibold text-blue-600 dark:text-blue-400">
                          <span className="flex items-center gap-1.5">
                            <Terminal className="h-3.5 w-3.5" />
                            DETAILED TECHNICAL BREAKDOWN & IMPACT
                          </span>
                          <span className="text-[10px] text-zinc-400 font-normal">Production Verified</span>
                        </div>

                        {/* System Design / Scaling / Deliverable 3-Card Grid */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="rounded-lg bg-white p-3 border border-zinc-200/80 shadow-xs dark:bg-zinc-900/60 dark:border-zinc-800">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                              System Design
                            </span>
                            <p className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                              {exp.architecturalBreakdown.systemDesign}
                            </p>
                          </div>

                          <div className="rounded-lg bg-white p-3 border border-zinc-200/80 shadow-xs dark:bg-zinc-900/60 dark:border-zinc-800">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              Scaling Metric
                            </span>
                            <p className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 leading-snug font-medium">
                              {exp.architecturalBreakdown.scalingMetric}
                            </p>
                          </div>

                          <div className="rounded-lg bg-white p-3 border border-zinc-200/80 shadow-xs dark:bg-zinc-900/60 dark:border-zinc-800">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                              Key Deliverable
                            </span>
                            <p className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                              {exp.architecturalBreakdown.keyDeliverable}
                            </p>
                          </div>
                        </div>

                        {/* Complete Impact Bullets */}
                        <div className="pt-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-2">
                            Key Architectural Deliverables & Impact:
                          </span>
                          <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
