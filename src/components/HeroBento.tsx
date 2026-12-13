import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Copy, 
  Check, 
  FileText, 
  Download,
  Github, 
  Linkedin, 
  MapPin, 
  Clock, 
  ArrowUpRight,
  Server
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export const HeroBento: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Live time in IST (Delhi, India)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#6366f1', '#10b981'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const coreFocusTags = ['Node.js', 'React 18', 'Next.js', 'Fabric.js', 'Redis', 'PostgreSQL'];

  return (
    <section id="top" className="relative pt-6 sm:pt-10 z-10">
      {/* Background kinetic ambient aurora */}
      <motion.div
        animate={{
          scale: [1, 1.08, 0.96, 1],
          opacity: [0.15, 0.22, 0.16, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-full max-w-5xl -translate-x-1/2 blur-[130px] dark:opacity-20"
      >
        <div className="h-full w-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 md:grid-cols-12"
      >
        {/* Main Hero Card (8 cols on desktop) */}
        <SpotlightCard
          className="md:col-span-8 flex flex-col justify-between"
          spotlightColor="rgba(59, 130, 246, 0.18)"
        >
          <div>
            {/* Status Badge */}
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span>{PORTFOLIO_DATA.personal.statusBadge}</span>
            </motion.div>

            {/* Name & Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl font-extrabold tracking-tight sm:text-5xl text-zinc-900 dark:text-zinc-50"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-2 text-base font-semibold text-zinc-700 sm:text-xl dark:text-zinc-300"
            >
              {PORTFOLIO_DATA.personal.title} —{' '}
              <span className="text-blue-600 dark:text-blue-400 font-normal">
                {PORTFOLIO_DATA.personal.subheadline}
              </span>
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base"
            >
              {PORTFOLIO_DATA.personal.bio}
            </motion.p>
          </div>

          {/* Call to Actions & Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60"
          >
            {/* 1-Click Copy Email Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleCopyEmail}
              type="button"
              className="group relative flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-zinc-900/20 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 transition-transform group-hover:-rotate-12" />
                  <span>Copy Email</span>
                </>
              )}
            </motion.button>

            {/* Resume Download & Preview CTA */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download="Devyank_Nagpal_Resume.pdf"
              className="flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 shadow-xs transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <Download className="h-4 w-4 text-blue-500" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              title="Preview Resume PDF in new tab"
              className="flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            >
              <FileText className="h-3.5 w-3.5 text-zinc-500" />
              <span>View PDF</span>
              <ArrowUpRight className="h-3 w-3 text-zinc-400" />
            </motion.a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 ml-auto">
              <motion.a
                whileHover={{ scale: 1.08, y: -1 }}
                whileTap={{ scale: 0.94 }}
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:border-zinc-400 hover:text-black dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.08, y: -1 }}
                whileTap={{ scale: 0.94 }}
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:border-zinc-400 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </SpotlightCard>

        {/* Location & Architecture Pulse (4 cols) */}
        <div className="flex flex-col gap-4 md:col-span-4">
          {/* Base Location & Time Bento */}
          <SpotlightCard
            className="flex flex-col justify-between"
            spotlightColor="rgba(139, 92, 246, 0.18)"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-rose-500" />
                  Base Location
                </span>
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-500">
                  IST (UTC+5:30)
                </span>
              </div>
              <div className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Delhi, India
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Available for Worldwide Remote & Relocation
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-indigo-500 animate-spin" style={{ animationDuration: '10s' }} />
                  <span>Local Time</span>
                </div>
                <div className="font-mono text-sm font-semibold tracking-wider text-indigo-600 dark:text-indigo-400">
                  {currentTime || 'Loading...'}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Current Focus & Core Stack Pulse */}
          <SpotlightCard
            className="flex flex-col justify-between bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 dark:from-zinc-900/80 dark:to-zinc-950/80"
            spotlightColor="rgba(16, 185, 129, 0.18)"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                  <Server className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                  Current Focus & Stack
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </span>
              </div>

              <div className="mt-2 text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Full-Stack Systems & Graphics
              </div>

              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Node.js background queues, Redis caching, Fabric.js canvas acceleration, and resilient multi-channel schemas.
              </p>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60">
              {coreFocusTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 shadow-2xs border border-zinc-200/70 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* 4 Quick Impact Metrics Grid (Full width bento row) */}
        {PORTFOLIO_DATA.personal.stats.map((stat, idx) => (
          <SpotlightCard
            key={stat.label}
            className="md:col-span-3 p-5 flex flex-col justify-between"
            spotlightColor={
              idx === 0
                ? 'rgba(59, 130, 246, 0.15)'
                : idx === 1
                ? 'rgba(16, 185, 129, 0.15)'
                : idx === 2
                ? 'rgba(139, 92, 246, 0.15)'
                : 'rgba(245, 158, 11, 0.15)'
            }
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl"
            >
              {stat.value}
            </motion.div>
            <div className="mt-2">
              <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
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
