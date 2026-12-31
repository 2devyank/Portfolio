import React from 'react';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface EducationCardProps {
  embedded?: boolean;
}

export const EducationCard: React.FC<EducationCardProps> = ({ embedded = false }) => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id={embedded ? undefined : 'education'} className={embedded ? '' : 'pt-14 sm:pt-20'}>
      {!embedded && (
        <div className="flex flex-col items-start gap-1.5 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Foundation</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-zinc-900 dark:text-zinc-50">
            Education
          </h2>
        </div>
      )}

      <SpotlightCard className="p-6" spotlightColor="rgba(168, 85, 247, 0.12)">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <span className="inline-block rounded-md bg-purple-500/10 px-2.5 py-0.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
              Computer Science &amp; Engineering
            </span>
            <h3 className="mt-2 text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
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

          <div className="rounded-2xl border border-purple-500/20 bg-purple-500/[0.04] p-4 text-center sm:min-w-[190px]">
            <div className="flex items-center justify-center gap-1.5 text-purple-600 dark:text-purple-400 font-bold text-sm">
              <Award className="h-4 w-4 text-amber-500" />
              <span>{education.honor || 'First Class Distinction'}</span>
            </div>
            <div className="mt-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              B.Tech in Computer Science
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {education.highlights.map((hl, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-xl bg-zinc-50 border border-zinc-200/60 p-3 text-xs text-zinc-800 dark:bg-zinc-900/60 dark:border-transparent dark:text-zinc-300"
              >
                <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-purple-500 shrink-0" />
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};
