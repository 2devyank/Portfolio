import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  FileText,
  Download,
  Github,
  Linkedin,
  MapPin,
  ArrowUpRight,
  Building2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export const HeroBento: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#6366f1', '#10b981'],
      });
    }
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="top" className="relative pt-6 sm:pt-10">
      {/* Subtle static ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[340px] w-full max-w-4xl -translate-x-1/2 opacity-10 blur-[120px] dark:opacity-15"
      >
        <div className="h-full w-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 md:grid-cols-12"
      >
        {/* Main Hero Card (8 cols) */}
        <SpotlightCard
          className="md:col-span-8 flex flex-col justify-between p-6 sm:p-8"
          spotlightColor="rgba(59, 130, 246, 0.14)"
        >
          <div>
            {/* Single Calm Availability Badge */}
            <motion.div
              variants={itemVariants}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{PORTFOLIO_DATA.personal.statusBadge}</span>
            </motion.div>

            {/* Name & Title */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl"
            >
              {PORTFOLIO_DATA.personal.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-2 text-base font-medium text-zinc-600 dark:text-zinc-300 sm:text-lg"
            >
              {PORTFOLIO_DATA.personal.title} ·{' '}
              <span className="text-blue-600 dark:text-blue-400">Delhi, India</span>
            </motion.p>

            {/* Tight Editorial Bio */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base"
            >
              {PORTFOLIO_DATA.personal.bio}
            </motion.p>
          </div>

          {/* Primary Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-2.5 pt-5 border-t border-zinc-200/60 dark:border-zinc-800/60"
          >
            <button
              onClick={handleCopyEmail}
              type="button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download="Devyank_Nagpal_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <Download className="h-4 w-4 text-blue-500" />
              <span>Download Resume</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              title="Preview Resume PDF in new tab"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>

            <div className="flex items-center gap-2 sm:ml-auto">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-black dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </SpotlightCard>

        {/* Quiet Snapshot Card (4 cols) */}
        <SpotlightCard
          className="md:col-span-4 flex flex-col justify-between p-6 sm:p-7"
          spotlightColor="rgba(139, 92, 246, 0.14)"
        >
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <Building2 className="h-3.5 w-3.5 text-blue-500" />
                  Currently
                </span>
                <span className="font-mono text-[11px] text-zinc-400">May 2024 – Present</span>
              </div>
              <div className="mt-1.5 text-base font-bold text-zinc-900 dark:text-zinc-100">
                SDE-1 (Full Stack) · Phot.ai
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                E-commerce catalog integrations (Walmart, Amazon, Shopify), Fabric.js editors &amp; Node.js APIs.
              </p>
            </div>

            <div className="border-t border-zinc-200/60 pt-4 dark:border-zinc-800/60">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-rose-500" />
                  Location
                </span>
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-600 dark:text-blue-400">
                  IST (UTC+5:30)
                </span>
              </div>
              <div className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Delhi, India
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Open to remote &amp; relocation
              </div>
            </div>
          </div>

          <a
            href="#projects"
            className="mt-6 inline-flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <span>Explore selected work</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-blue-500" />
          </a>
        </SpotlightCard>

        {/* 4 Quiet Impact Metrics */}
        {PORTFOLIO_DATA.personal.stats.map((stat, idx) => (
          <SpotlightCard
            key={stat.label}
            enableHoverLift
            className="md:col-span-3 p-5 flex flex-col justify-between"
            spotlightColor={
              idx === 0
                ? 'rgba(59, 130, 246, 0.12)'
                : idx === 1
                ? 'rgba(16, 185, 129, 0.12)'
                : idx === 2
                ? 'rgba(139, 92, 246, 0.12)'
                : 'rgba(245, 158, 11, 0.12)'
            }
          >
            <div className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              {stat.value}
            </div>
            <div className="mt-2">
              <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {stat.label}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {stat.sub}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </motion.div>
    </section>
  );
};
