import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Cpu, 
  CheckCircle, 
  Sparkles, 
  Box,
  Cloud,
  Terminal,
  Zap,
  Layers,
  Database
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ProjectsBento: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // Interactive mini canvas demo state
  const [canvasColor, setCanvasColor] = useState('#3b82f6');
  const [canvasShape, setCanvasShape] = useState<'rect' | 'circle' | 'triangle'>('rect');
  const [canvasFilter, setCanvasFilter] = useState(0);

  const project = PORTFOLIO_DATA.projects[0];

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
          <span>Flagship Engineering Build</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
          Featured Production Project
        </h2>
        <p className="max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          A production-grade vector diagramming & AI visual computing suite demonstrating advanced Fabric.js v6 canvas architecture, Gemini AI graph generation, and edge serverless deployment.
        </p>
      </motion.div>

      {/* Flagship Project Bento Showcase */}
      {project && (
        <SpotlightCard
          className="p-6 sm:p-8"
          spotlightColor="rgba(59, 130, 246, 0.2)"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Project Overview & Specs (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    {project.metricBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-600 dark:text-orange-400">
                    <Cloud className="h-3.5 w-3.5" />
                    Cloudflare Workers Edge
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-zinc-700 dark:text-zinc-300">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>

                {/* Core Technical Highlights */}
                <div className="mt-5 space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    Key Architectural Pillars:
                  </div>
                  {project.architecturalHighlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2">
                      <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills & Actions */}
              <div className="mt-8 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.demoUrl && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:bg-blue-700 hover:shadow-lg"
                    >
                      <span>Launch Live App</span>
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
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub Repository</span>
                    </motion.a>
                  )}

                  <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => setActiveProject(project)}
                    type="button"
                    className="ml-auto text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Inspect Architecture Specs →
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Right Column: Live Interactive Canvas Playground (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200/60 dark:border-zinc-800/60 mb-4">
                  <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <Box className="h-4 w-4" />
                    FABRIC.JS LIVE SANDBOX
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">60 FPS Hardware-Accelerated</span>
                </div>

                {/* Live Canvas Viewport */}
                <div className="relative flex h-52 w-full items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950/80 overflow-hidden shadow-xs">
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="shadow-xl cursor-pointer"
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    style={{
                      width: canvasShape === 'triangle' ? 0 : 80,
                      height: canvasShape === 'triangle' ? 0 : 80,
                      backgroundColor: canvasShape === 'triangle' ? 'transparent' : canvasColor,
                      borderRadius: canvasShape === 'circle' ? '50%' : '12px',
                      borderLeft: canvasShape === 'triangle' ? '40px solid transparent' : undefined,
                      borderRight: canvasShape === 'triangle' ? '40px solid transparent' : undefined,
                      borderBottom: canvasShape === 'triangle' ? `80px solid ${canvasColor}` : undefined,
                      filter: `hue-rotate(${canvasFilter}deg) drop-shadow(0 8px 24px ${canvasColor}66)`,
                    }}
                  />
                  <span className="absolute bottom-2 right-3 text-[10px] font-mono text-zinc-400">
                    Canvas Viewport (Interactive)
                  </span>
                </div>

                {/* Interactive Controls */}
                <div className="mt-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">Geometric Shape:</span>
                    <div className="flex gap-1.5">
                      {(['rect', 'circle', 'triangle'] as const).map((s) => (
                        <motion.button
                          key={s}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => setCanvasShape(s)}
                          className={`rounded-lg px-3 py-1 text-[11px] font-mono capitalize transition-colors ${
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
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">Vector Tint:</span>
                    <div className="flex gap-2">
                      {['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'].map((c) => (
                        <motion.button
                          key={c}
                          whileHover={{ scale: 1.25 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setCanvasColor(c)}
                          className={`h-5 w-5 rounded-full border ${
                            canvasColor === c ? 'ring-2 ring-blue-500 ring-offset-2' : 'border-black/20'
                          }`}
                          style={{ backgroundColor: c }}
                          aria-label={`Color ${c}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">Shader Angle:</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="360"
                        value={canvasFilter}
                        onChange={(e) => setCanvasFilter(Number(e.target.value))}
                        className="w-24 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="font-mono text-[10px] text-zinc-400 w-8">{canvasFilter}°</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Cloudflare Worker CTA banner */}
              <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/[0.04] p-3 text-xs dark:bg-blue-950/20">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                    Live Cloudflare Worker Deployment
                  </span>
                  <span className="text-[10px] font-mono text-emerald-500">Global Edge</span>
                </div>
                <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                  Includes Gemini v1beta integration, cycle-safe graph layout, and offline-first IndexedDB storage.
                </p>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  <span>drawingcraft.devyanknagpal2002.workers.dev</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      )}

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
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {activeProject.category}
                  </span>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                    {activeProject.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {activeProject.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 space-y-4 text-xs sm:text-sm">
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Terminal className="h-4 w-4 text-blue-500" />
                    Core Technical Challenge Solved
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm">
                    {activeProject.challengeSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-purple-500" />
                    End-to-End Architectural Pillars
                  </h4>
                  <ul className="mt-2 space-y-2 text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm">
                    {activeProject.architecturalHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-amber-500" />
                    Complete Technology Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Close
                </button>
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm"
                  >
                    <span>Launch Live on Workers</span>
                    <ExternalLink className="h-3.5 w-3.5" />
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
