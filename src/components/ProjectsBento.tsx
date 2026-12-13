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
  MessageSquare,
  Send,
  Paperclip,
  Users,
  Wand2,
  Lock,
  Image as ImageIcon
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ChatMessage {
  id: number;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  { id: 1, sender: 'Devyank', text: 'Socket.IO room connected on Render API', time: '02:04 PM', isMe: true },
  { id: 2, sender: 'Aarav', text: 'Uploaded group banner via Cloudinary', time: '02:05 PM', isMe: false },
];

export const ProjectsBento: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // Interactive mini canvas demo state (DiagramCraft)
  const [canvasColor, setCanvasColor] = useState('#3b82f6');
  const [canvasShape, setCanvasShape] = useState<'rect' | 'circle' | 'triangle'>('rect');
  const [canvasFilter, setCanvasFilter] = useState(0);

  // Interactive mini WebSocket chat preview state (Chai Pe Charcha)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [chatInput, setChatInput] = useState('');

  // Interactive AI BG Removal & SBG preview state (SD Worx)
  const [sbgMode, setSbgMode] = useState<'original' | 'removed' | 'studio' | 'corporate'>('studio');

  const handleSendChatPreview = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [
      ...prev.slice(-3),
      {
        id: Date.now(),
        sender: 'You',
        text: trimmed,
        time: 'Just now',
        isMe: true,
      },
    ]);
    setChatInput('');
  };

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
          Featured Production Projects
        </h2>
        <p className="max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Production web applications spanning Fabric.js v6 vector computing with Gemini AI, enterprise AI photo editing, and real-time bidirectional WebSocket messaging.
        </p>
      </motion.div>

      {/* Flagship Project Bento Showcases */}
      <div className="space-y-6">
        {PORTFOLIO_DATA.projects.map((project: Project, idx: number) => {
          const isDiagramCraft = project.id === 'diagramcraft';
          const isSdWorx = project.id === 'sd-worx-photo-editor';
          const isChatApp = project.id === 'chai-pe-charcha';
          const hasInteractivePanel = isDiagramCraft || isSdWorx || isChatApp;

          return (
            <SpotlightCard
              key={project.id}
              className="p-6 sm:p-8"
              spotlightColor={
                idx === 0
                  ? 'rgba(59, 130, 246, 0.2)'
                  : idx === 1
                  ? 'rgba(139, 92, 246, 0.18)'
                  : 'rgba(16, 185, 129, 0.18)'
              }
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Column: Project Overview & Specs */}
                <div className={`${hasInteractivePanel ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col justify-between`}>
                  <div>
                    {/* Badges Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {project.category}
                      </span>
                      {project.metricBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          <Sparkles className="h-3.5 w-3.5" />
                          {project.metricBadge}
                        </span>
                      )}
                      {project.hostingBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-600 dark:text-orange-400">
                          <Cloud className="h-3.5 w-3.5" />
                          {project.hostingBadge}
                        </span>
                      )}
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
                          <span>{project.backendGithubUrl ? 'Frontend Repo' : 'GitHub Repository'}</span>
                        </motion.a>
                      )}

                      {project.backendGithubUrl && (
                        <motion.a
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          href={project.backendGithubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Backend API Repo</span>
                        </motion.a>
                      )}

                      {!project.demoUrl && !project.githubUrl && (
                        <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 px-3.5 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
                          <Lock className="h-3.5 w-3.5 text-amber-500" />
                          <span>Private Client Deployment (No Public Link)</span>
                        </span>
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

                {/* Right Column for DiagramCraft: Fabric.js Interactive Sandbox */}
                {isDiagramCraft && (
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
                )}

                {/* Right Column for SD Worx: Interactive AI Background Removal & SBG Preview */}
                {isSdWorx && (
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-200/60 dark:border-zinc-800/60 mb-4">
                        <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                          <Wand2 className="h-4 w-4" />
                          AI BG REMOVAL &amp; SBG STUDIO
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">Fabric.js + Canvas API</span>
                      </div>

                      {/* Simulated Corporate Portrait Canvas */}
                      <div
                        className="relative flex h-52 w-full items-center justify-center rounded-xl border border-dashed border-zinc-300 overflow-hidden shadow-xs transition-all duration-300 dark:border-zinc-700"
                        style={{
                          background:
                            sbgMode === 'original'
                              ? 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)'
                              : sbgMode === 'removed'
                              ? 'repeating-conic-gradient(#e4e4e7 0% 25%, #ffffff 0% 50%) 50% / 16px 16px'
                              : sbgMode === 'studio'
                              ? 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)'
                              : 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
                        }}
                      >
                        {/* Cluttered original backdrop elements */}
                        {sbgMode === 'original' && (
                          <div className="pointer-events-none absolute inset-0 opacity-35">
                            <div className="absolute left-6 top-6 h-16 w-12 rounded bg-slate-600/40" />
                            <div className="absolute right-8 top-8 h-24 w-20 rounded-lg bg-slate-700/30" />
                          </div>
                        )}

                        {/* Foreground Subject Silhouette */}
                        <motion.div
                          layout
                          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                          className="relative z-10 flex flex-col items-center"
                        >
                          <div className="h-14 w-14 rounded-full bg-zinc-900 dark:bg-zinc-100 shadow-lg ring-4 ring-white/30" />
                          <div className="-mt-1 h-16 w-28 rounded-t-3xl bg-zinc-900 dark:bg-zinc-100 shadow-xl" />
                        </motion.div>

                        <span className="absolute bottom-2 right-3 rounded bg-black/55 px-2 py-0.5 text-[10px] font-mono text-white backdrop-blur-xs">
                          {sbgMode === 'original'
                            ? 'Raw Upload'
                            : sbgMode === 'removed'
                            ? 'Alpha Cutout'
                            : sbgMode === 'studio'
                            ? 'SBG: Studio Gradient'
                            : 'SBG: Corporate Slate'}
                        </span>
                      </div>

                      {/* SBG Pipeline Mode Switcher */}
                      <div className="mt-4">
                        <div className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                          <ImageIcon className="h-3.5 w-3.5 text-purple-500" />
                          <span>Interactive Canvas Pipeline Stage:</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {(
                            [
                              { id: 'original', label: '1. Raw Image' },
                              { id: 'removed', label: '2. AI BG Removed' },
                              { id: 'studio', label: '3. SBG Studio' },
                              { id: 'corporate', label: '4. Corporate Brand' },
                            ] as const
                          ).map((mode) => (
                            <motion.button
                              key={mode.id}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => setSbgMode(mode.id)}
                              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-mono transition-colors ${
                                sbgMode === mode.id
                                  ? 'bg-purple-600 text-white shadow-xs'
                                  : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700'
                              }`}
                            >
                              {mode.label}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Private Client Portal Note */}
                    <div className="mt-5 rounded-xl border border-purple-500/20 bg-purple-500/[0.04] p-3 text-xs dark:bg-purple-950/20">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                          Dedicated Enterprise Portal
                        </span>
                        <span className="text-[10px] font-mono text-purple-500">sdworx.phot.ai</span>
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        Built for SD Worx internal workforce teams; access is restricted to client enterprise accounts.
                      </p>
                    </div>
                  </div>
                )}

                {/* Right Column for Chai Pe Charcha: Interactive WebSocket Room Preview */}
                {isChatApp && (
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-200/60 dark:border-zinc-800/60 mb-4">
                        <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <MessageSquare className="h-4 w-4" />
                          CHAI PE CHARCHA • ROOM PREVIEW
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          WS Connected
                        </span>
                      </div>

                      {/* Mini Chat Header */}
                      <div className="rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950/80 overflow-hidden shadow-xs">
                        <div className="flex items-center justify-between border-b border-zinc-200/70 bg-zinc-50/80 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/60">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                              <Users className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <div className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100">Engineering Lounge</div>
                              <div className="text-[9px] text-zinc-500">Socket.IO Group • /group</div>
                            </div>
                          </div>
                          <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
                            JWT Auth
                          </span>
                        </div>

                        {/* Chat Messages Stream */}
                        <div className="h-40 space-y-2.5 overflow-y-auto p-3 text-xs">
                          {chatMessages.map((msg) => (
                            <motion.div
                              key={msg.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-xl px-3 py-1.5 text-[11px] leading-snug ${
                                  msg.isMe
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                                }`}
                              >
                                <span className="block text-[9px] font-semibold opacity-75 mb-0.5">
                                  {msg.sender}
                                </span>
                                {msg.text}
                              </div>
                              <span className="mt-0.5 text-[9px] text-zinc-400 font-mono">{msg.time}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Interactive Test Input */}
                        <form
                          onSubmit={handleSendChatPreview}
                          className="flex items-center gap-1.5 border-t border-zinc-200/70 bg-zinc-50/60 p-2 dark:border-zinc-800 dark:bg-zinc-900/50"
                        >
                          <span className="p-1 text-zinc-400" title="Cloudinary Media Attachment">
                            <Paperclip className="h-3.5 w-3.5" />
                          </span>
                          <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Type a message preview..."
                            className="flex-1 bg-transparent px-1.5 py-1 text-[11px] text-zinc-800 placeholder-zinc-400 outline-none dark:text-zinc-200"
                          />
                          <button
                            type="submit"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700"
                            aria-label="Send preview message"
                          >
                            <Send className="h-3 w-3" />
                          </button>
                        </form>
                      </div>
                    </div>

                    {/* Live Netlify + Render CTA banner */}
                    <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3 text-xs dark:bg-emerald-950/20">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                          Live Full-Stack Deployment
                        </span>
                        <span className="text-[10px] font-mono text-emerald-500">Netlify + Render</span>
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        React + MUI client connected to Express + MongoDB + Socket.IO API & Cloudinary storage.
                      </p>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
                      >
                        <span>coffeeparbatey.netlify.app/login</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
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
                    <span>Launch Live App</span>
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
