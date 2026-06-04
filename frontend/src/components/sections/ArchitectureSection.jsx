import { motion } from 'framer-motion'
import { ArrowDown, Box, Database, HardDrive, Monitor } from 'lucide-react'

const layers = [
  {
    icon: Monitor,
    label: 'React Frontend',
    sublabel: 'Vite · Tailwind · Framer Motion',
    color: '#00D4FF',
    detail: 'SPA with React Router, animated page transitions, responsive UI.',
  },
  {
    icon: Box,
    label: 'Node.js API',
    sublabel: 'Express · Multer · REST',
    color: '#00FF88',
    detail: 'RESTful endpoints for file upload, retrieval, and deletion. CORS, rate limiting, error handling.',
  },
  {
    icon: Database,
    label: 'PostgreSQL',
    sublabel: 'Neon · Migrations · Indexes',
    color: '#FFB800',
    detail: 'Relational storage for file metadata, user data, audit logs, and future analytics tables.',
  },
  {
    icon: HardDrive,
    label: 'Storage Layer',
    sublabel: 'Local v1 · S3-Ready v2',
    color: '#FF4560',
    detail: 'Abstracted storage adapter. Ships local in V1, swappable to S3/R2/GCS with zero API changes.',
  },
]

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-ve-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-4">
            System Architecture
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-800 leading-tight mt-4 mb-4">
            Designed for scale{' '}
            <span className="text-ve-muted_text font-400">from day one.</span>
          </h2>
          <p className="text-ve-muted_text text-lg">
            Each layer is independently replaceable. Clean interfaces between concerns means future upgrades
            don't require rewrites — just additions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Architecture Diagram */}
          <div className="flex flex-col items-center gap-0">
            {layers.map((layer, i) => {
              const Icon = layer.icon
              return (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="w-full max-w-md"
                >
                  <div
                    className="ve-card group cursor-default relative overflow-hidden"
                    style={{ borderColor: `${layer.color}20` }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ background: `radial-gradient(ellipse at center, ${layer.color}08 0%, transparent 70%)` }}
                    />
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${layer.color}15`, border: `1px solid ${layer.color}30` }}
                      >
                        <Icon size={20} style={{ color: layer.color }} />
                      </div>
                      <div>
                        <div className="font-display font-700 text-ve-text">{layer.label}</div>
                        <div className="text-xs font-mono text-ve-muted_text mt-0.5">{layer.sublabel}</div>
                      </div>
                    </div>
                  </div>

                  {i < layers.length - 1 && (
                    <div className="flex items-center justify-center py-1">
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-px h-3 bg-ve-border" />
                        <ArrowDown size={12} className="text-ve-border" />
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Layer Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {layers.map((layer) => {
              const Icon = layer.icon
              return (
                <div key={layer.label} className="flex gap-4 p-4 rounded-xl hover:bg-ve-surface transition-colors duration-200">
                  <div
                    className="w-1 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer.color }}
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={14} style={{ color: layer.color }} />
                      <span className="font-display font-700 text-ve-text text-sm">{layer.label}</span>
                    </div>
                    <p className="text-ve-muted_text text-sm leading-relaxed">{layer.detail}</p>
                  </div>
                </div>
              )
            })}

            <div className="mt-6 p-4 rounded-xl bg-ve-surface border border-ve-border">
              <div className="text-xs font-mono text-ve-muted_text mb-2">FUTURE ADDITIONS</div>
              <div className="flex flex-wrap gap-2">
                {['Redis Queue', 'Bull.js Workers', 'S3 Storage', 'WebSockets', 'JWT Auth', 'Rate Limiting', 'CDN'].map((tag) => (
                  <span key={tag} className="text-xs px-2 py-1 rounded bg-ve-muted text-ve-muted_text font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
