import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { ProjectsBento } from './components/ProjectsBento';
import { BackgroundTabs, BackgroundTabKey } from './components/BackgroundTabs';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true;
    }
    return true;
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [backgroundTab, setBackgroundTab] = useState<BackgroundTabKey>('experience');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
        {/* Quiet hairline background grid */}
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-20 dark:opacity-30 z-0" />

        {/* Sticky Glass Navbar */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          activeBackgroundTab={backgroundTab}
          onSelectBackgroundTab={setBackgroundTab}
        />

        {/* Calm, Scannable Bento Container */}
        <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 pb-12">
          <HeroBento />
          <ProjectsBento />
          <BackgroundTabs
            activeTab={backgroundTab}
            setActiveTab={setBackgroundTab}
          />
        </main>

        {/* Footer */}
        <Footer />

        {/* Command Palette (Cmd + K) */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onSelectBackgroundTab={setBackgroundTab}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
