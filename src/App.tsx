import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { ProjectsBento } from './components/ProjectsBento';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { EducationCard } from './components/EducationCard';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { KineticBackground } from './components/KineticBackground';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true; // Default to dark mode first
    }
    return true;
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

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
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Background kinetic grid pattern */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-25 dark:opacity-40 z-0" />

      {/* Global Interactive Kinetic Background Constellation */}
      <KineticBackground />

      {/* Sticky Glass Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Kinetic Bento Container */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 pb-16">
        <HeroBento />
        <ArchitectureFlow />
        <ProjectsBento />
        <ExperienceSection />
        <SkillsMatrix />
        <EducationCard />
      </main>

      {/* Footer */}
      <Footer />

      {/* Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    </div>
  );
}

export default App;
