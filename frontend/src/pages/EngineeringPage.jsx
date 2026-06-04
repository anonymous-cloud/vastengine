import { motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Cpu,
  Database,
  Zap,
  GitBranch,
  Server,
  Layers,
} from 'lucide-react'

const phases = [
  {
    title: 'Problem',
    icon: AlertTriangle,
    color: '#FF4560',
    content: `As file volumes scale, synchronous upload handling becomes a bottleneck. A single large file blocks
    the request thread, timeouts increase, memory spikes, and users see failures. Without a queue layer,
    horizontal scaling is impossible — you can't distribute work that's tightly coupled to a single server process.`,
    callout: 'Synchronous I/O blocks at scale — 1000 concurrent uploads means 1000 blocked threads.',
  },
  {
    title: 'V1 Solution',
    icon: CheckCircle,
    color: '#00FF88',
    content: `VastEngine V1 solves the immediate problem cleanly: Express + Multer handles uploads, files are stored
    locally with metadata tracked in PostgreSQL. The storage adapter is already abstracted behind an interface,
    so swapping to S3 requires zero changes to the API layer. This is intentional — the right design now
    prevents painful rewrites later.`,
    callout: 'Abstracted storage interface: StorageAdapter.save(file) → works locally and in S3.',
  },
  {
    title: 'Future Solution',
    icon: Zap,
    color: '#00D4FF',
    content: `V2 introduces a Bull.js queue backed by Redis. Upload requests are immediately acknowledged, then
    processed asynchronously by worker processes. This decouples request handling from file processing,
    enables retries, priority queuing, dead-letter queues, and scales horizontally. V3 adds metrics 
    collection at every queue stage for full observability.`,
    callout: 'Queue-based: upload request → queue → N workers → storage → notify. No blocked threads.',
  },
]

const techStack = [
  { layer: 'Frontend', tech: 'React 18 + Vite 5', detail: 'SPA with code splitting, lazy routes' },
  { layer: 'Styling', tech: 'Tailwind CSS', detail: 'Utility-first, design tokens via config' },
  { layer: 'Animation', tech: 'Framer Motion', detail: 'Spring physics, staggered reveals' },
  { layer: 'API Client', tech: 'Axios', detail: 'Interceptors, progress events, retry logic' },
  { layer: 'API Server', tech: 'Express.js', detail: 'MVC structure, middleware chain, CORS' },
  { layer: 'File Handling', tech: 'Multer', detail: 'Multipart parsing, type validation, size limits' },
  { layer: 'Database', tech: 'PostgreSQL', detail: 'Migrations, indexes, JSONB for metadata' },
  { layer: 'ORM', tech: 'pg (node-postgres)', detail: 'Lightweight, no overhead, full SQL control' },
  { layer: 'File Storage', tech: 'Local → S3 (v2)', detail: 'StorageAdapter interface decouples backend' },
]

const decisions = [
  {
    decision: 'No ORM framework (Prisma/Sequelize)',
    rationale: 'Raw pg gives full SQL control. ORMs add magic that obscures real behavior. V1 is simple enough to not need one.',
  },
  {
    decision: 'Storage via Adapter pattern',
    rationale: "Switching from local to S3 should be a config change, not a code change. The StorageAdapter interface makes that possible.",
  },
  {
    decision: 'Modular Express routes',
    rationale: 'Each domain (files, users, analytics) gets its own router. Adding V2 features means adding files, not editing existing ones.',
  },
  {
    decision: 'React Router with lazy loading',
    rationale: 'Each page is a separate chunk. Recruiters landing on the homepage don\'t download dashboard code until they navigate to it.',
  },
  {
    decision: 'Mock data fallback in hooks',
    rationale: 'The UI works even when the backend is offline. Demo-ability matters for a portfolio project.',
  },
]

export default function EngineeringPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto px-6 py-16"
    >
      {/* Header */}
      <div className="mb-14">
        <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-3">
          Engineering Showcase
        </span>
        <h1 className="font-display text-5xl font-800 text-ve-text mt-3 leading-tight">
          How VastEngine is built
          <br />
          <span className="text-ve-muted_text font-400 text-4xl">and why it's built that way.</span>
        </h1>
        <p className="text-ve-muted_text text-lg mt-4 max-w-2xl">
          This page documents the technical decisions, architecture rationale, and growth path behind
          VastEngine. Not a tutorial — an engineering showcase.
        </p>
      </div>

      {/* Problem → Solution → Scale */}
      <div className="space-y-6 mb-16">
        {phases.map((phase, i) => {
          const Icon = phase.icon
          return (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="ve-card relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 bottom-0 w-1 rounded-l-xl"
                style={{ backgroundColor: phase.color }}
              />
              <div className="pl-4">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${phase.color}15`, border: `1px solid ${phase.color}30` }}
                  >
                    <Icon size={16} style={{ color: phase.color }} />
                  </div>
                  <h2 className="font-display font-700 text-ve-text text-xl">{phase.title}</h2>
                </div>
                <p className="text-ve-muted_text leading-relaxed mb-4">{phase.content}</p>
                <div
                  className="rounded-xl p-4 font-mono text-sm"
                  style={{ backgroundColor: `${phase.color}08`, border: `1px solid ${phase.color}20`, color: phase.color }}
                >
                  {phase.callout}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Architecture Flow Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="ve-card mb-16"
      >
        <h2 className="font-display font-700 text-ve-text text-xl mb-6">
          Request Lifecycle — V1 vs V2
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* V1 Flow */}
          <div>
            <div className="text-xs font-mono text-ve-green mb-4 ve-badge border-ve-green/30 bg-ve-green/5 w-fit">v1 — synchronous</div>
            <div className="space-y-2">
              {[
                { icon: '🌐', label: 'Browser', detail: 'POST /api/files/upload' },
                { icon: '⚙️', label: 'Express Middleware', detail: 'CORS → Rate Limit → Multer' },
                { icon: '📁', label: 'File Controller', detail: 'Validate → Save → DB Insert' },
                { icon: '💾', label: 'Local Storage', detail: '/uploads/filename.ext' },
                { icon: '🗄️', label: 'PostgreSQL', detail: 'INSERT INTO files (...)' },
                { icon: '✅', label: 'Response', detail: '201 { file }' },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  {i > 0 && (
                    <div className="ml-3 w-px h-3 bg-ve-border flex-shrink-0 -mt-1 mb-1" />
                  )}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-ve-muted w-full">
                    <span className="text-base">{step.icon}</span>
                    <div>
                      <div className="text-sm font-700 text-ve-text">{step.label}</div>
                      <div className="text-xs font-mono text-ve-muted_text">{step.detail}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* V2 Flow */}
          <div>
            <div className="text-xs font-mono text-ve-accent mb-4 ve-badge border-ve-accent/30 bg-ve-accent/5 w-fit">v2 — async queue</div>
            <div className="space-y-2">
              {[
                { icon: '🌐', label: 'Browser', detail: 'POST /api/files/upload' },
                { icon: '⚙️', label: 'Express', detail: 'Auth → Validate → Acknowledge' },
                { icon: '📬', label: 'Bull Queue (Redis)', detail: 'Enqueue job with file metadata' },
                { icon: '↩️', label: 'Immediate Response', detail: '202 { jobId, status: "queued" }' },
                { icon: '👷', label: 'Worker Process', detail: 'Dequeue → Process → Upload to S3' },
                { icon: '📢', label: 'WebSocket Notify', detail: "Emit 'upload:complete' to client" },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  {i > 0 && (
                    <div className="ml-3 w-px h-3 bg-ve-border flex-shrink-0 -mt-1 mb-1" />
                  )}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-ve-muted w-full">
                    <span className="text-base">{step.icon}</span>
                    <div>
                      <div className="text-sm font-700 text-ve-text">{step.label}</div>
                      <div className="text-xs font-mono text-ve-muted_text">{step.detail}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tech Stack Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="ve-card mb-16"
      >
        <h2 className="font-display font-700 text-ve-text text-xl mb-6">Full Tech Stack</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ve-border">
                <th className="text-left text-xs text-ve-muted_text font-500 pb-3 w-32">Layer</th>
                <th className="text-left text-xs text-ve-muted_text font-500 pb-3 w-48">Technology</th>
                <th className="text-left text-xs text-ve-muted_text font-500 pb-3">Detail</th>
              </tr>
            </thead>
            <tbody>
              {techStack.map((row, i) => (
                <tr key={i} className="border-b border-ve-border/50 last:border-0">
                  <td className="py-3 text-ve-muted_text text-xs font-mono">{row.layer}</td>
                  <td className="py-3 text-ve-accent font-700">{row.tech}</td>
                  <td className="py-3 text-ve-muted_text">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Engineering Decisions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="ve-card"
      >
        <h2 className="font-display font-700 text-ve-text text-xl mb-6">
          Key Engineering Decisions
        </h2>
        <div className="space-y-4">
          {decisions.map((d, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-ve-muted transition-colors duration-200">
              <div className="w-6 h-6 rounded-full bg-ve-accent/10 border border-ve-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-mono text-ve-accent">{i + 1}</span>
              </div>
              <div>
                <div className="font-display font-700 text-ve-text mb-1">{d.decision}</div>
                <div className="text-ve-muted_text text-sm">{d.rationale}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
