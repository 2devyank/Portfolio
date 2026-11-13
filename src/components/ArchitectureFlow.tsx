import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, 
  Layout, 
  Cpu, 
  Zap, 
  Radio, 
  Database, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Terminal, 
  Sparkles,
  Layers
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface ArchitectureNode {
  id: string;
  name: string;
  role: string;
  tech: string;
  latencyTier: string;
  icon: React.ElementType;
  color: string;
  badgeBg: string;
  borderColor: string;
  description: string;
  responsibilities: string[];
  samplePayload: string;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'client-ui',
    name: '1. Client & Application Layer',
    role: 'Responsive Interfaces & State',
    tech: 'React 18 / Next.js / Tailwind',
    latencyTier: '<100ms FCP / LCP',
    icon: Layout,
    color: 'text-blue-500',
    badgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-500/30',
    description: 'Server and client components orchestrating optimistic state, role-based workspace permissions, and responsive user flows.',
    responsibilities: [
      'Optimistic state updates for instant perceived speed',
      'Zod-based client validation matching Walmart schemas',
      'Multi-tenant workspace state & dynamic theme tokens'
    ],
    samplePayload: `{\n  "workspaceId": "ws_enterprise_chumbak",\n  "action": "SYNC_CATALOG",\n  "channels": ["walmart", "amazon", "shopify"],\n  "skuCount": 1420\n}`
  },
  {
    id: 'canvas-engine',
    name: '2. Visual Computing Engine',
    role: 'Interactive 60FPS Canvas',
    tech: 'Fabric.js / HTML5 Canvas / Web Workers',
    latencyTier: '16.6ms (60 FPS)',
    icon: Cpu,
    color: 'text-purple-500',
    badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-500/30',
    description: 'Hardware-accelerated graphics layer with sub-pixel rendering, multi-layer compositing, and decoupled Web Worker pixel processing.',
    responsibilities: [
      'Fabric.js canvas viewport transforms & sub-pixel alignment',
      'Command-pattern undo/redo history state tree',
      'Web Worker offloading for zero main-thread UI jank'
    ],
    samplePayload: `{\n  "renderEngine": "Fabric.js v5",\n  "layers": 12,\n  "viewport": { "zoom": 1.25, "pan": [120, -45] },\n  "gpuAcceleration": true\n}`
  },
  {
    id: 'nodejs-backend',
    name: '3. Node.js Async Dispatcher',
    role: 'Fault-Tolerant Microservices & Queues',
    tech: 'Node.js / Express / Worker Queues',
    latencyTier: 'Asynchronous / Non-blocking',
    icon: Zap,
    color: 'text-amber-500',
    badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-500/30',
    description: 'Distributed background job dispatcher executing multi-step AI inference, image optimizations, and heavy catalog data translation without blocking HTTP threads.',
    responsibilities: [
      'Event-driven worker execution with automatic retries & backoff',
      'Worker queue offloading for heavy e-commerce SKU operations',
      'Preventing HTTP gateway timeouts on multi-minute AI rendering jobs'
    ],
    samplePayload: `{\n  "event": "image.ai_segmentation_requested",\n  "runtime": "Node.js v20 LTS",\n  "idempotencyKey": "job_9x77a2",\n  "status": "QUEUED_WORKER"\n}`
  },
  {
    id: 'redis-cache',
    name: '4. Distributed In-Memory Cache',
    role: 'Sub-Millisecond Cache & Pub/Sub',
    tech: 'Redis / Pub-Sub / Server-Sent Events',
    latencyTier: '<2ms Read/Write',
    icon: Radio,
    color: 'text-rose-500',
    badgeBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    borderColor: 'border-rose-500/30',
    description: 'High-speed caching tier managing token rate-limiting, temporary session storage, and streaming live execution progress to clients via SSE.',
    responsibilities: [
      'Real-time Server-Sent Events (SSE) progress broadcasting',
      'Distributed rate-limiting across external enterprise APIs',
      'Sub-millisecond session validation & active user states'
    ],
    samplePayload: `{\n  "cacheKey": "catalog:ws_enterprise_chumbak:status",\n  "channel": "sse:progress:ws_enterprise_chumbak",\n  "state": "PROCESSING_85%",\n  "ttl": 3600\n}`
  },
  {
    id: 'postgres-db',
    name: '5. Relational Multi-Tenant Store',
    role: 'ACID Persistent Data',
    tech: 'PostgreSQL / SQL Data Modeling',
    latencyTier: '<10ms Query Execution',
    icon: Database,
    color: 'text-emerald-500',
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-500/30',
    description: 'Relational data backbone supporting strict multi-tenant schema isolation, normalized e-commerce product catalogs, and audit logs.',
    responsibilities: [
      'Strict multi-tenant organization & workspace partition',
      'Normalized catalog tables matching Walmart/Amazon schemas',
      'Role-based access control (RBAC) permission queries'
    ],
    samplePayload: `{\n  "table": "merchants_catalog_items",\n  "tenantId": "org_chumbak_in",\n  "walmartStatus": "APPROVED",\n  "complianceVerified": true\n}`
  }
];

export const ArchitectureFlow: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[0]);
  const [simulating, setSimulating] = useState(false);
  const [simulatedIndex, setSimulatedIndex] = useState(0);

  const triggerSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    let current = 0;
    setSimulatedIndex(0);
    setSelectedNode(ARCHITECTURE_NODES[0]);

    const interval = setInterval(() => {
      current += 1;
      if (current < ARCHITECTURE_NODES.length) {
        setSimulatedIndex(current);
        setSelectedNode(ARCHITECTURE_NODES[current]);
      } else {
        clearInterval(interval);
        setSimulating(false);
      }
    }, 900);
  };

  return (
    <section id="architecture" className="pt-16 sm:pt-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Network className="h-3.5 w-3.5" />
            <span>Interactive Systems Architecture</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl text-zinc-900 dark:text-zinc-50">
            Full-Stack Production System Flow
          </h2>
          <p className="mt-1 max-w-2xl text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Interactive trace of how real-time client UI, GPU visual computing, asynchronous event queues, and persistent databases interact in production.
          </p>
        </div>

        {/* Live Simulation Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={triggerSimulation}
          disabled={simulating}
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:shadow-lg disabled:opacity-60 self-start sm:self-auto"
        >
          <Play className={`h-3.5 w-3.5 ${simulating ? 'animate-spin' : ''}`} />
          <span>{simulating ? 'Simulating Pipeline Event...' : 'Simulate Live Pipeline Event'}</span>
        </motion.button>
      </motion.div>

      {/* Main Architecture Interactive Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Horizontal Pipeline Flow (8 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1 flex items-center gap-2">
            <span>Production Data & Execution Pipeline</span>
            <span className="text-[10px] text-zinc-400 font-normal">(Click any node to inspect specs)</span>
          </div>

          {ARCHITECTURE_NODES.map((node, index) => {
            const isSelected = selectedNode.id === node.id;
            const isSimulatingActive = simulating && simulatedIndex === index;
            const Icon = node.icon;

            return (
              <motion.div
                key={node.id}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={() => {
                  if (!simulating) setSelectedNode(node);
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border p-4 transition-all ${
                  isSelected || isSimulatingActive
                    ? 'border-blue-500 bg-blue-50/70 shadow-md dark:border-blue-500/80 dark:bg-blue-950/30'
                    : 'border-zinc-200/80 bg-white/90 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700'
                }`}
              >
                {/* Active Indicator Bar */}
                {(isSelected || isSimulatingActive) && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500"
                  />
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${node.badgeBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {node.name}
                        </h3>
                        {isSimulatingActive && (
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {node.role}
                      </p>
                    </div>
                  </div>

                  <div className="text-right hidden sm:block">
                    <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {node.latencyTier}
                    </span>
                    <div className="mt-1 font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      {node.tech.split('/')[0]}
                    </div>
                  </div>
                </div>

                {/* Connecting Arrow for mobile */}
                {index < ARCHITECTURE_NODES.length - 1 && (
                  <div className="mt-2 flex justify-center text-zinc-300 dark:text-zinc-700">
                    <span className="text-xs">↓</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Node Deep Specification Inspector (5 cols) */}
        <div className="lg:col-span-5">
          <SpotlightCard className="h-full flex flex-col justify-between p-6" spotlightColor="rgba(59, 130, 246, 0.16)">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200/60 dark:border-zinc-800/60">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <Terminal className="h-3 w-3" />
                  ARCHITECTURAL INSPECTOR
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {selectedNode.latencyTier}
                </span>
              </div>

              {/* Title & Description */}
              <div className="mt-4">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {selectedNode.name}
                </h3>
                <div className="mt-1 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {selectedNode.tech}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {selectedNode.description}
                </p>
              </div>

              {/* Architectural Responsibilities */}
              <div className="mt-4">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  System Responsibilities
                </h4>
                <div className="space-y-1.5">
                  {selectedNode.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span className="leading-snug">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live JSON Payload Wire Mock */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1.5">
                  <span>LIVE WIRE EVENT PAYLOAD</span>
                  <span className="text-[10px] text-emerald-500">200 OK</span>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-400 border border-zinc-800 shadow-inner">
                  <code>{selectedNode.samplePayload}</code>
                </pre>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-zinc-200/50 dark:border-zinc-800/50 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1 font-mono">
                <Sparkles className="h-3 w-3 text-amber-500" />
                Production Topology
              </span>
              <span>Phot.ai & SaaS Architecture</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

