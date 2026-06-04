import { motion } from 'framer-motion'
import { Check, Clock, Lock } from 'lucide-react'

const roadmap = [
  {
    version: 'v1',
    title: 'Scalable Upload Platform',
    status: 'live',
    items: [
      'React + Vite frontend',
      'Express.js REST API',
      'PostgreSQL schema',
      'File upload / list / delete',
      'Modern SaaS landing page',
      'Engineering showcase page',
      'Dashboard with analytics',
    ],
  },
  {
    version: 'v2',
    title: 'Background Job Processing',
    status: 'next',
    items: [
      'Bull.js + Redis queue',
      'Async file processing workers',
      'S3-compatible cloud storage',
      'Real-time job status (WebSockets)',
      'Email notifications',
      'Retry & failure handling',
    ],
  },
  {
    version: 'v3',
    title: 'Analytics Dashboard',
    status: 'planned',
    items: [
      'Upload trend charts',
      'Storage usage over time',
      'Bandwidth monitoring',
      'File type distribution',
      'Peak usage heatmaps',
    ],
  },
  {
    version: 'v4',
    title: 'Export Service',
    status: 'planned',
    items: [
      'CSV / JSON export',
      'Bulk download with zip',
      'Signed URL generation',
      'Scheduled export jobs',
      'Email-on-complete delivery',
    ],
  },
  {
    version: 'v5',
    title: 'Role-Based Access Control',
    status: 'planned',
    items: [
      'JWT authentication',
      'Admin / Editor / Viewer roles',
      'File-level permissions',
      'Invite & user management',
      'Session audit logs',
    ],
  },
  {
    version: 'v6',
    title: 'Enterprise Reporting',
    status: 'planned',
    items: [
      'PDF report generation',
      'Scheduled digest emails',
      'Multi-workspace support',
      'SSO / SAML integration',
      'Compliance audit exports',
    ],
  },
]

const statusConfig = {
  live: { icon: Check, color: 've-green', label: 'Live', bg: 'bg-ve-green/10 border-ve-green/30' },
  next: { icon: Clock, color: 've-accent', label: 'Up Next', bg: 'bg-ve-accent/10 border-ve-accent/30' },
  planned: { icon: Lock, color: 've-muted_text', label: 'Planned', bg: 'bg-ve-muted border-ve-border' },
}

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-4">
            Product Roadmap
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-800 leading-tight mt-4 mb-4">
            Six versions.{' '}
            <span className="text-ve-muted_text font-400">One vision.</span>
          </h2>
          <p className="text-ve-muted_text text-lg">
            Each version is a self-contained, deployable milestone. The codebase expands without
            breaking what came before.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadmap.map((item, i) => {
            const cfg = statusConfig[item.status]
            const StatusIcon = cfg.icon
            return (
              <motion.div
                key={item.version}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`ve-card group relative overflow-hidden ${
                  item.status === 'live' ? 'border-ve-green/30' : ''
                }`}
              >
                {item.status === 'live' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-ve-green/5 to-transparent pointer-events-none" />
                )}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-mono text-ve-muted_text uppercase tracking-wider">
                      {item.version}
                    </span>
                    <h3 className="font-display font-700 text-ve-text mt-1">{item.title}</h3>
                  </div>
                  <span className={`ve-badge text-xs ${cfg.bg} text-${cfg.color}`}>
                    <StatusIcon size={10} />
                    {cfg.label}
                  </span>
                </div>

                <ul className="space-y-2">
                  {item.items.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-ve-muted_text">
                      <div
                        className={`w-1 h-1 rounded-full flex-shrink-0 bg-${cfg.color}`}
                      />
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
