import React from 'react';
import { Sun, Moon, Command, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { BackgroundTabKey } from './BackgroundTabs';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  onOpenCommandPalette: () => void;
  activeBackgroundTab: BackgroundTabKey;
  onSelectBackgroundTab: (tab: BackgroundTabKey) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenCommandPalette,
  activeBackgroundTab,
  onSelectBackgroundTab,
}) => {
  const handleTabNav = (tab: BackgroundTabKey) => {
    onSelectBackgroundTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-8">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-zinc-200/70 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/80">
        {/* Identity */}
        <a href="#top" className="group flex items-center gap-3 min-h-[44px]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-xs font-bold text-white shadow-sm">
            DN
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
              {PORTFOLIO_DATA.personal.name}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Full Stack Engineer
            </div>
          </div>
        </a>

        {/* Clean Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-zinc-200/60 bg-zinc-100/60 p-1 text-xs font-medium text-zinc-600 dark:border-zinc-800/60 dark:bg-zinc-900/60 dark:text-zinc-400">
          <a
            href="#projects"
            className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Projects
          </a>
          <a
            href="#background"
            onClick={() => handleTabNav('experience')}
            className={`rounded-full px-3.5 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 ${
              activeBackgroundTab === 'experience' ? 'text-zinc-900 dark:text-zinc-100' : ''
            }`}
          >
            Experience
          </a>
          <a
            href="#background"
            onClick={() => handleTabNav('skills')}
            className={`rounded-full px-3.5 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 ${
              activeBackgroundTab === 'skills' ? 'text-zinc-900 dark:text-zinc-100' : ''
            }`}
          >
            Skills
          </a>
          <a
            href="#contact"
            className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Contact
          </a>
        </div>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            type="button"
            className="flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-100/70 px-3 py-1.5 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            title="Open Command Palette (Cmd + K)"
            aria-label="Open Command Palette"
          >
            <Command className="h-3.5 w-3.5 text-blue-500" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-block rounded bg-zinc-200/80 px-1 py-0.5 text-[10px] font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={() => setDarkMode((prev) => !prev)}
            type="button"
            aria-label="Toggle color theme"
            className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/70 text-zinc-600 transition-colors hover:bg-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-700" />
            )}
          </button>

          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Send className="h-3 w-3" />
            <span>Connect</span>
          </a>
        </div>
      </nav>
    </header>
  );
};
