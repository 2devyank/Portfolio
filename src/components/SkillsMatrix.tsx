import React, { useState } from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface SkillsMatrixProps {
  embedded?: boolean;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ embedded = false }) => {
  const [filterLevel, setFilterLevel] = useState<'all' | 'highlight'>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="h-4 w-4 text-blue-500" />;
      case 'Server':
        return <Server className="h-4 w-4 text-indigo-500" />;
      case 'Database':
        return <Database className="h-4 w-4 text-emerald-500" />;
      case 'Wrench':
        return <Wrench className="h-4 w-4 text-amber-500" />;
      default:
        return <Code2 className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <section id={embedded ? undefined : 'skills'} className={embedded ? '' : 'pt-14 sm:pt-20'}>
      {/* Header / Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        {!embedded ? (
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Code2 className="h-3.5 w-3.5" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl text-zinc-900 dark:text-zinc-50">
              Skills &amp; Tooling
            </h2>
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Production-verified stack across frontend architecture, Node.js services, and data layers.
          </p>
        )}

        <div className="inline-flex self-start items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setFilterLevel('all')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              filterLevel === 'all'
                ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            All Skills
          </button>
          <button
            type="button"
            onClick={() => setFilterLevel('highlight')}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 transition-colors ${
              filterLevel === 'highlight'
                ? 'bg-white text-blue-600 shadow-xs dark:bg-zinc-800 dark:text-blue-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>Core Stack</span>
          </button>
        </div>
      </div>

      {/* 4-Bento Category Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PORTFOLIO_DATA.skills.map((category: SkillCategory, idx: number) => {
          const displayedSkills =
            filterLevel === 'highlight'
              ? category.skills.filter((s) => s.highlight)
              : category.skills;

          return (
            <SpotlightCard
              key={category.category}
              className="flex flex-col justify-between p-5"
              spotlightColor={
                idx === 0
                  ? 'rgba(59, 130, 246, 0.12)'
                  : idx === 1
                  ? 'rgba(99, 102, 241, 0.12)'
                  : idx === 2
                  ? 'rgba(16, 185, 129, 0.12)'
                  : 'rgba(245, 158, 11, 0.12)'
              }
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {category.category}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {displayedSkills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        skill.highlight
                          ? 'border-blue-500/25 bg-blue-50/80 text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-blue-300'
                          : 'border-zinc-200/80 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300'
                      }`}
                    >
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
};
