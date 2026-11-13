import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Cpu, 
  CheckCircle, 
  Sparkles, 
  Box
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ProjectsBento: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // Interactive mini canvas demo state for project 1
  const [canvasColor, setCanvasColor] = useState('#3b82f6');
  const [canvasShape, setCanvasShape] = useState<'rect' | 'circle' | 'triangle'>('rect');
  const [canvasFilter, setCanvasFilter] = useState(0);

  return (
    <section id="projects" className="pt-16 sm:pt-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-start gap-2 mb-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          <FolderGit2 className="h-3.5 w-3.5" />
          <span>Flagship Engineering Builds</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
          Featured Architecture & Projects
        </h2>
        <p className="max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Flagship systems demonstrating high-framerate visual computing, multi-tenant e-commerce orchestration, and asynchronous distributed job pipelines.
        </p>
      </motion.div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {PORTFOLIO_DATA.projects.map((project: Project, idx: number) => {
          const isPrimary = idx === 0;

          return (
            <SpotlightCard
              key={project.id}
              className={`flex flex-col justify-between ${
                isPrimary ? 'md:col-span-12 lg:col-span-8' : 'md:col-span-6 lg:col-span-4'
              }`}
              spotlightColor={
                idx === 0
                  ? 'rgba(59, 130, 246, 0.2)'
                  : idx === 1
                  ? 'rgba(139, 92, 246, 0.2)'
                  : 'rgba(16, 185, 129, 0.2)'
              }
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                    {project.category}
                  </span>
                  {project.metricBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                      <Sparkles className="h-3 w-3" />
                      {project.metricBadge}
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <h3 className="mt-3 text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>

                {/* Interactive Mini-Demo Sandbox for Project 1 */}
                {isPrimary && (
                  <div className="mt-4 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                        <Box className="h-3.5 w-3.5" />
                        FABRIC.JS LIVE KINETIC SANDBOX
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">60 FPS Hardware-Accelerated</span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Live Canvas Mock */}
                      <div className="relative flex h-36 w-full sm:w-1/2 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950/70 overflow-hidden shadow-xs">
                        <motion.div
                          layout
                          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                          className="shadow-lg cursor-pointer transform"
                          whileHover={{ scale: 1.15, rotate: 5 }}
                          style={{
                            width: canvasShape === 'triangle' ? 0 : 64,
                            height: canvasShape === 'triangle' ? 0 : 64,
                            backgroundColor: canvasShape === 'triangle' ? 'transparent' : canvasColor,
                            borderRadius: canvasShape === 'circle' ? '50%' : '8px',
                            borderLeft: canvasShape === 'triangle' ? '32px solid transparent' : undefined,
                            borderRight: canvasShape === 'triangle' ? '32px solid transparent' : undefined,
                            borderBottom: canvasShape === 'triangle' ? `64px solid ${canvasColor}` : undefined,
                            filter: `hue-rotate(${canvasFilter}deg) drop-shadow(0 6px 16px ${canvasColor}66)`,
                          }}
                        />
                        <span className="absolute bottom-1 right-2 text-[9px] font-mono text-zinc-400">
                          Canvas Render Viewport
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="flex w-full sm:w-1/2 flex-col gap-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500 text-[11px]">Shape:</span>
                          <div className="flex gap-1">
                            {(['rect', 'circle', 'triangle'] as const).map((s) => (
                              <motion.button
                                key={s}
                                whileTap={{ scale: 0.92 }}
                                onClick={() => setCanvasShape(s)}
                                className={`rounded px-2.5 py-0.5 text-[10px] font-mono capitalize transition-colors ${
                                  canvasShape === s
                                    ? 'bg-blue-600 text-white shadow-xs'
                                    : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700'
                                }`}
                              >
                                {s}
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500 text-[11px]">Color Tint:</span>
                          <div className="flex gap-1.5">
                            {['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'].map((c) => (
                              <motion.button
                                key={c}
                                whileHover={{ scale: 1.25 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setCanvasColor(c)}
                                className={`h-4 w-4 rounded-full border ${
                                  canvasColor === c ? 'ring-2 ring-blue-500 ring-offset-1' : 'border-black/20'
                                }`}
                                style={{ backgroundColor: c }}
                                aria-label={`Color ${c}`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500 text-[11px]">Shader Filter:</span>
                          <input
                            type="range"
                            min="0"
                            max="360"
                            value={canvasFilter}
                            onChange={(e) => setCanvasFilter(Number(e.target.value))}
                            className="w-24 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Key Architectural Highlights */}
                <div className="mt-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <div className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
                    System Architecture Highlights:
                  </div>
                  {project.architecturalHighlights.slice(0, isPrimary ? 4 : 3).map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-1.5">
                      <Cpu className="mt-0.5 h-3 w-3 shrink-0 text-blue-500" />
                      <span className="text-[11px] leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer row: Tech Stack & Actions */}
              <div className="mt-6 pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50">
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-zinc-100/90 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.demoUrl && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                    >
                      <span>Live App</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </motion.a>
                  )}

                  {project.githubUrl && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </motion.a>
                  )}

                  <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => setActiveProject(project)}
                    type="button"
                    className="ml-auto text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Deep Specs →
                  </motion.button>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Project Deep Architecture Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {activeProject.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-zinc-900 dark:text-zinc-100">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {activeProject.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Core Technical Challenge Solved
                  </h4>
                  <p className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {activeProject.challengeSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Full Architectural Highlights
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-zinc-600 dark:text-zinc-300">
                    {activeProject.architecturalHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Complete Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                >
                  Close
                </button>
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
