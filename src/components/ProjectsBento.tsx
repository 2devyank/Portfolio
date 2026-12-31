import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Github,
  CheckCircle,
  Box,
  Terminal,
  Zap,
  Layers,
  Lock,
  Wand2,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ProjectsBento: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Interactive Fabric.js sandbox state inside DiagramCraft modal
  const [canvasColor, setCanvasColor] = useState('#3b82f6');
  const [canvasShape, setCanvasShape] = useState<'rect' | 'circle' | 'triangle'>('rect');
  const [canvasFilter, setCanvasFilter] = useState(0);

  // Interactive SBG preview state inside SD Worx modal
  const [sbgMode, setSbgMode] = useState<'original' | 'removed' | 'studio' | 'corporate'>('studio');

  return (
    <section id="projects" className="pt-14 sm:pt-20">
      {/* Header */}
      <div className="flex flex-col items-start gap-1.5 mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <FolderGit2 className="h-3.5 w-3.5" />
          <span>Selected Work</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-zinc-900 dark:text-zinc-50">
          Featured Projects
        </h2>
        <p className="max-w-xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Production web applications across vector canvas tooling, enterprise AI image editing, and real-time messaging.
        </p>
      </div>

      {/* Balanced 3-Column Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.projects.map((project: Project, idx: number) => (
          <SpotlightCard
            key={project.id}
            enableHoverLift
            className="flex flex-col justify-between p-6"
            spotlightColor={
              idx === 0
                ? 'rgba(59, 130, 246, 0.14)'
                : idx === 1
                ? 'rgba(139, 92, 246, 0.14)'
                : 'rgba(16, 185, 129, 0.14)'
            }
          >
            <div>
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  {project.category}
                </span>
                {project.hostingBadge && (
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {project.hostingBadge}
                  </span>
                )}
              </div>

              {/* Title & Short Description */}
              <h3 className="mt-3.5 text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {project.title.split(':')[0]}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

              {/* Top 2 Key Highlights */}
              <ul className="mt-4 space-y-1.5 text-[11px] text-zinc-700 dark:text-zinc-300">
                {project.architecturalHighlights.slice(0, 2).map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span className="line-clamp-2 leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer: Compact Tech Stack & Links */}
            <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techStack.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800/60 dark:text-zinc-400">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Github className="h-3 w-3" />
                    <span>Code</span>
                  </a>
                )}

                {!project.demoUrl && !project.githubUrl && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    <Lock className="h-3 w-3 text-amber-500" />
                    <span>Private Client</span>
                  </span>
                )}

                <button
                  onClick={() => setActiveProject(project)}
                  type="button"
                  className="ml-auto min-h-[36px] px-2 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  {project.id === 'diagramcraft' || project.id === 'sd-worx-photo-editor'
                    ? 'Specs & Demo →'
                    : 'Specs →'}
                </button>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Deep Architecture & Interactive Demo Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-4">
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
                  type="button"
                  aria-label="Close modal"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Optional Interactive Sandbox for DiagramCraft */}
              {activeProject.id === 'diagramcraft' && (
                <div className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      <Box className="h-3.5 w-3.5" />
                      INTERACTIVE CANVAS PREVIEW
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">Fabric.js Controls</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="relative flex h-36 w-full sm:w-1/2 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950/80 overflow-hidden">
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                        style={{
                          width: canvasShape === 'triangle' ? 0 : 64,
                          height: canvasShape === 'triangle' ? 0 : 64,
                          backgroundColor: canvasShape === 'triangle' ? 'transparent' : canvasColor,
                          borderRadius: canvasShape === 'circle' ? '50%' : '10px',
                          borderLeft: canvasShape === 'triangle' ? '32px solid transparent' : undefined,
                          borderRight: canvasShape === 'triangle' ? '32px solid transparent' : undefined,
                          borderBottom: canvasShape === 'triangle' ? `64px solid ${canvasColor}` : undefined,
                          filter: `hue-rotate(${canvasFilter}deg) drop-shadow(0 6px 16px ${canvasColor}66)`,
                        }}
                      />
                    </div>

                    <div className="flex w-full sm:w-1/2 flex-col gap-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-[11px]">Shape:</span>
                        <div className="flex gap-1">
                          {(['rect', 'circle', 'triangle'] as const).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setCanvasShape(s)}
                              className={`rounded px-2.5 py-1 text-[10px] font-mono capitalize ${
                                canvasShape === s
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-[11px]">Tint:</span>
                        <div className="flex gap-1">
                          {['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'].map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setCanvasColor(c)}
                              className="flex h-7 w-7 items-center justify-center rounded-full"
                              aria-label={`Select color ${c}`}
                            >
                              <span
                                className={`h-4 w-4 rounded-full border ${
                                  canvasColor === c ? 'ring-2 ring-blue-500 ring-offset-1' : 'border-black/20'
                                }`}
                                style={{ backgroundColor: c }}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-[11px]">Hue:</span>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={canvasFilter}
                          onChange={(e) => setCanvasFilter(Number(e.target.value))}
                          className="w-28 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Optional Interactive SBG Studio for SD Worx */}
              {activeProject.id === 'sd-worx-photo-editor' && (
                <div className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-purple-600 dark:text-purple-400">
                      <Wand2 className="h-3.5 w-3.5" />
                      AI BG REMOVAL &amp; SBG WORKFLOW
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">sdworx.phot.ai</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div
                      className="relative flex h-36 w-full sm:w-1/2 items-center justify-center rounded-lg border border-dashed border-zinc-300 overflow-hidden dark:border-zinc-700"
                      style={{
                        background:
                          sbgMode === 'original'
                            ? 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)'
                            : sbgMode === 'removed'
                            ? 'repeating-conic-gradient(#e4e4e7 0% 25%, #ffffff 0% 50%) 50% / 14px 14px'
                            : sbgMode === 'studio'
                            ? 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)'
                            : 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)',
                      }}
                    >
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="h-10 w-10 rounded-full bg-zinc-900 dark:bg-zinc-100 shadow-md ring-2 ring-white/30" />
                        <div className="-mt-1 h-12 w-20 rounded-t-2xl bg-zinc-900 dark:bg-zinc-100 shadow-lg" />
                      </div>
                    </div>

                    <div className="grid w-full sm:w-1/2 grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'original', label: '1. Raw' },
                          { id: 'removed', label: '2. Cutout' },
                          { id: 'studio', label: '3. SBG Studio' },
                          { id: 'corporate', label: '4. Corporate' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setSbgMode(mode.id)}
                          className={`rounded-lg px-2.5 py-2 text-[11px] font-mono transition-colors ${
                            sbgMode === mode.id
                              ? 'bg-purple-600 text-white'
                              : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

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
                    Architectural Highlights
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
                    Technology Stack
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

              <div className="mt-7 flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>{activeProject.backendGithubUrl ? 'Frontend Repo' : 'GitHub'}</span>
                  </a>
                )}
                {activeProject.backendGithubUrl && (
                  <a
                    href={activeProject.backendGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Backend API Repo</span>
                  </a>
                )}
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setActiveProject(null)}
                  type="button"
                  className="min-h-[40px] rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
