import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Sparkles, 
  Check
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const SkillsMatrix: React.FC = () => {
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
    <section id="skills" className="pt-16 sm:pt-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Code2 className="h-3.5 w-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
            Skills & Architectural Tooling
          </h2>
          <p className="mt-1 max-w-xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Core competencies across modern frontend frameworks, distributed backend runtimes, and low-latency databases.
          </p>
        </div>

        {/* Filter toggle */}
        <div className="flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterLevel('all')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              filterLevel === 'all'
                ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            All Skills
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterLevel('highlight')}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 transition-colors ${
              filterLevel === 'highlight'
                ? 'bg-white text-blue-600 shadow-xs dark:bg-zinc-800 dark:text-blue-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>Flagship Focus</span>
          </motion.button>
        </div>
      </motion.div>

      {/* 4-Bento Category Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PORTFOLIO_DATA.skills.map((category: SkillCategory, idx: number) => {
          const displayedSkills = filterLevel === 'highlight'
            ? category.skills.filter((s) => s.highlight)
            : category.skills;

          return (
            <SpotlightCard
              key={category.category}
              className="flex flex-col justify-between"
              spotlightColor={
                idx === 0
                  ? 'rgba(59, 130, 246, 0.15)'
                  : idx === 1
                  ? 'rgba(99, 102, 241, 0.15)'
                  : idx === 2
                  ? 'rgba(16, 185, 129, 0.15)'
                  : 'rgba(245, 158, 11, 0.15)'
              }
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                      {category.category}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills tags list */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {displayedSkills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                      className={`group relative flex cursor-default items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                        skill.highlight
                          ? 'border-blue-500/30 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-blue-300 shadow-xs'
                          : 'border-zinc-200/80 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300'
                      }`}
                    >
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] font-mono text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                          {skill.level}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-[11px] text-zinc-400 pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50">
                <span className="font-mono">{displayedSkills.length} Technologies</span>
                <span className="flex items-center gap-1 text-emerald-500">
                  <Check className="h-3 w-3" /> Production Verified
                </span>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
};
