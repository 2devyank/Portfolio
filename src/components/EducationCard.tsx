import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const EducationCard: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="pt-16 sm:pt-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-start gap-2 mb-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-600 dark:text-purple-400">
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Academic Foundation</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
          Education & Engineering Rigor
        </h2>
      </motion.div>

      <SpotlightCard className="p-6 sm:p-8" spotlightColor="rgba(168, 85, 247, 0.15)">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <span className="inline-block rounded-md bg-purple-500/10 px-2.5 py-0.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
              Computer Science & Engineering
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {education.institution}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {education.degree}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {education.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {education.location}
              </span>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.04 }}
            className="rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] p-4 text-center sm:min-w-[190px] shadow-xs cursor-default"
          >
            <div className="flex items-center justify-center gap-1.5 text-purple-600 dark:text-purple-400 font-bold text-sm sm:text-base">
              <Award className="h-4 w-4 text-amber-500" />
              <span>{education.honor || 'First Class Distinction'}</span>
            </div>
            <div className="mt-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              B.Tech in Computer Science
            </div>
            <div className="mt-2 inline-block rounded-full bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-mono font-medium text-purple-600 dark:text-purple-400">
              Graduate Milestone
            </div>
          </motion.div>
        </div>

        <div className="mt-6 pt-5 border-t border-zinc-200/60 dark:border-zinc-800/60">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Key Highlights & Areas of Study
          </h4>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {education.highlights.map((hl, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="flex items-start gap-2 rounded-xl bg-zinc-50 border border-zinc-200/60 p-3 text-xs text-zinc-800 dark:bg-zinc-900/60 dark:border-transparent dark:text-zinc-300"
              >
                <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-purple-500 shrink-0" />
                <span>{hl}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};
