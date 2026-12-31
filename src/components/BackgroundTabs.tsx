import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Code2, Network, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ExperienceSection } from './ExperienceSection';
import { SkillsMatrix } from './SkillsMatrix';
import { ArchitectureFlow } from './ArchitectureFlow';
import { EducationCard } from './EducationCard';

export type BackgroundTabKey = 'experience' | 'skills' | 'architecture' | 'education';

interface BackgroundTabsProps {
  activeTab: BackgroundTabKey;
  setActiveTab: (tab: BackgroundTabKey) => void;
}

const totalSkillsCount = PORTFOLIO_DATA.skills.reduce(
  (sum, category) => sum + category.skills.length,
  0
);

const TABS: {
  id: BackgroundTabKey;
  label: string;
  count: string;
  icon: React.ElementType;
}[] = [
  {
    id: 'experience',
    label: 'Experience',
    count: `${PORTFOLIO_DATA.experiences.length}`,
    icon: Briefcase,
  },
  {
    id: 'skills',
    label: 'Skills & Stack',
    count: `${totalSkillsCount}`,
    icon: Code2,
  },
  {
    id: 'architecture',
    label: 'System Flow',
    count: '5',
    icon: Network,
  },
  {
    id: 'education',
    label: 'Education',
    count: 'B.Tech',
    icon: GraduationCap,
  },
];

export const BackgroundTabs: React.FC<BackgroundTabsProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <section id="background" className="pt-14 sm:pt-20 scroll-mt-24">
      {/* Section Header */}
      <div className="mb-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Credentials &amp; Architecture
        </span>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl text-zinc-900 dark:text-zinc-50">
          Experience, Skills &amp; Systems
        </h2>
      </div>

      {/* Prominent Full-Row Tab Bar in Natural Left-to-Right Reading Flow */}
      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-100/70 p-1.5 sm:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900/70"
      >
        {TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                isActive
                  ? 'text-zinc-900 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="backgroundTabIndicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl border border-zinc-200/80 bg-white shadow-xs dark:border-zinc-700/70 dark:bg-zinc-800"
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 shrink-0 ${
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400'
                }`}
              />
              <span className="relative z-10 truncate">{tab.label}</span>
              <span
                className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    : 'bg-zinc-200/70 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {activeTab === 'experience' && <ExperienceSection embedded />}
          {activeTab === 'skills' && <SkillsMatrix embedded />}
          {activeTab === 'architecture' && <ArchitectureFlow embedded />}
          {activeTab === 'education' && <EducationCard embedded />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
