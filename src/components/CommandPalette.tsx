import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Copy, 
  Check, 
  Sun, 
  Moon, 
  Briefcase, 
  FolderGit2, 
  Code2, 
  GraduationCap, 
  Network,
  Github, 
  Linkedin,
  Download,
  FileText,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { BackgroundTabKey } from './BackgroundTabs';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  onSelectBackgroundTab: (tab: BackgroundTabKey) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  darkMode,
  setDarkMode,
  onSelectBackgroundTab,
}) => {
  const [query, setQuery] = useState('');
  const [copiedAction, setCopiedAction] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAction(label);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#3b82f6', '#8b5cf6', '#10b981'],
      });
    }
    setTimeout(() => setCopiedAction(null), 2500);
  };

  const scrollToBackgroundTab = (tab: BackgroundTabKey) => {
    onSelectBackgroundTab(tab);
    onClose();
    setTimeout(() => {
      document.getElementById('background')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const actions = [
    {
      id: 'section-proj',
      title: 'Go to Featured Projects',
      category: 'Navigation',
      icon: FolderGit2,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'section-exp',
      title: 'Go to Experience & Case Studies',
      category: 'Navigation',
      icon: Briefcase,
      action: () => scrollToBackgroundTab('experience'),
    },
    {
      id: 'section-skills',
      title: 'Go to Tech Stack & Skills',
      category: 'Navigation',
      icon: Code2,
      action: () => scrollToBackgroundTab('skills'),
    },
    {
      id: 'section-arch',
      title: 'Go to System Flow Architecture',
      category: 'Navigation',
      icon: Network,
      action: () => scrollToBackgroundTab('architecture'),
    },
    {
      id: 'section-edu',
      title: 'Go to Education',
      category: 'Navigation',
      icon: GraduationCap,
      action: () => scrollToBackgroundTab('education'),
    },
    {
      id: 'action-copy-email',
      title: `Copy Email (${PORTFOLIO_DATA.personal.email})`,
      category: 'Contact',
      icon: copiedAction === 'email' ? Check : Copy,
      badge: copiedAction === 'email' ? 'Copied!' : undefined,
      action: () => copyToClipboard(PORTFOLIO_DATA.personal.email, 'email'),
    },
    {
      id: 'action-download-resume',
      title: 'Download Resume (PDF)',
      category: 'Resume',
      icon: Download,
      action: () => {
        const link = document.createElement('a');
        link.href = PORTFOLIO_DATA.personal.resumeUrl;
        link.download = 'Devyank_Nagpal_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onClose();
      },
    },
    {
      id: 'action-view-resume',
      title: 'View Resume PDF in New Tab',
      category: 'Resume',
      icon: FileText,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.resumeUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'link-github',
      title: 'Open GitHub Profile (2devyank)',
      category: 'External Links',
      icon: Github,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'link-linkedin',
      title: 'Open LinkedIn Profile',
      category: 'External Links',
      icon: Linkedin,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'action-toggle-theme',
      title: `Switch to ${darkMode ? 'Light' : 'Dark'} Mode`,
      category: 'Preferences',
      icon: darkMode ? Sun : Moon,
      action: () => {
        setDarkMode((prev) => !prev);
      },
    },
  ];

  const filtered = actions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:pt-28">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95"
            onKeyDown={handleKeyDownList}
          >
            {/* Search Input Bar */}
            <div className="flex items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search sections..."
                className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
              />
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-400">
                  No commands match <span className="font-semibold text-zinc-600 dark:text-zinc-300">"{query}"</span>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                        isSelected
                          ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300'
                          : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 ${isSelected ? 'text-blue-500' : 'text-zinc-400'}`} />
                        <span className="font-medium">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-500">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-[10px] text-zinc-400">{item.category}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer key hint */}
            <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/50 px-4 py-2 text-[11px] text-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2">
                <span>Navigate <kbd className="font-mono font-semibold">↑</kbd> <kbd className="font-mono font-semibold">↓</kbd></span>
                <span>Select <kbd className="font-mono font-semibold">↵</kbd></span>
              </div>
              <div>Press <kbd className="font-mono font-semibold">ESC</kbd> to exit</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
