import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Command, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenCommandPalette,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-8">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-zinc-200/60 bg-white/70 px-4 py-3 shadow-lg shadow-black/5 backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:shadow-black/20"
      >
        {/* Identity & Status */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 font-bold text-white shadow-md shadow-blue-500/20">
            DN
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-zinc-950"></span>
            </span>
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-tight text-zinc-900 group-hover:text-blue-500 transition-colors dark:text-zinc-100 dark:group-hover:text-blue-400">
              {PORTFOLIO_DATA.personal.name}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Full Stack Engineer
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-zinc-200/50 bg-zinc-100/50 p-1 text-xs font-medium text-zinc-600 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-400">
          <a
            href="#architecture"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Architecture
          </a>
          <a
            href="#projects"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Case Studies
          </a>
          <a
            href="#skills"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Skills
          </a>
          <a
            href="#education"
            className="rounded-full px-3 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Education
          </a>
        </div>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-2">
          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            type="button"
            className="flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-100/80 px-2.5 py-1.5 text-xs text-zinc-600 transition-all hover:border-zinc-300 hover:bg-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            title="Open Command Palette (Cmd + K)"
          >
            <Command className="h-3.5 w-3.5 text-blue-500" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-block rounded bg-zinc-200/80 px-1 py-0.5 text-[10px] font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              ⌘K
            </kbd>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            type="button"
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 text-zinc-600 transition-all hover:bg-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-700" />
            )}
          </button>

          {/* Contact / Hire CTA */}
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="hidden sm:flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-md shadow-blue-500/20 transition-all hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="h-3 w-3" />
            <span>Connect</span>
          </a>
        </div>
      </motion.nav>
    </header>
  );
};
