import { motion } from 'framer-motion'
import {
  Upload,
  Cpu,
  BarChart2,
  FileText,
  Download,
  Cloud,
  Shield,
  Bell,
} from 'lucide-react'

const features = [
  {
    icon: Upload,
    title: 'Secure Uploads',
    description:
      'Multi-format file uploads with real-time progress tracking, type validation, and secure local storage in V1.',
    status: 'live',
    version: 'v1',
  },
  {
    icon: Cpu,
    title: 'Background Processing',
    description:
      'Queue-based job processing with Bull.js and Redis. Async file transformation, compression, and virus scanning.',
    status: 'planned',
    version: 'v2',
  },
  {
    icon: BarChart2,
    title: 'Analytics Dashboard',
    description:
      'Deep visibility into upload patterns, storage trends, bandwidth usage, and user behavior over time.',
    status: 'planned',
    version: 'v3',
  },
  {
    icon: FileText,
    title: 'Reporting Engine',
    description:
      'Automated report generation with scheduled delivery. PDF exports, summary digests, and audit trails.',
    status: 'planned',
    version: 'v4',
  },
  {
    icon: Download,
    title: 'Export Services',
    description:
      'One-click CSV and JSON exports. Bulk download support with zip compression and signed URL delivery.',
    status: 'planned',
    version: 'v4',
  },
  {
    icon: Cloud,
    title: 'Cloud Storage',
    description:
      'Seamless S3-compatible storage backends. AWS S3, Cloudflare R2, and GCS adapters with CDN integration.',
    status: 'planned',
    version: 'v2',
  },
  {
    icon: Shield,
    title: 'Role-Based Access',
    description:
      'JWT + RBAC authentication system. Admin, editor, and viewer roles with granular file-level permissions.',
    status: 'planned',
    version: 'v5',
  },
  {
    icon: Bell,
    title: 'Notifications',
    description:
      'Real-time webhooks, email alerts, and in-app notifications for upload completion, errors, and quota warnings.',
    status: 'planned',
    version: 'v2',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ve-surface/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-4">
            Platform Capabilities
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-800 leading-tight mt-4 mb-4">
            Everything your team needs.{' '}
            <span className="text-ve-muted_text font-400">Built to grow.</span>
          </h2>
          <p className="text-ve-muted_text text-lg">
            VastEngine is architected to expand. V1 ships the upload core — every subsequent version
            adds a production-grade capability layer.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ve-border rounded-2xl overflow-hidden">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-ve-bg p-6 group hover:bg-ve-surface transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-ve-accent/0 to-transparent group-hover:from-ve-accent/5 transition-all duration-300 pointer-events-none" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-ve-muted flex items-center justify-center group-hover:bg-ve-accent/10 transition-colors duration-300">
                      <Icon size={18} className="text-ve-muted_text group-hover:text-ve-accent transition-colors duration-300" />
                    </div>
                    <span
                      className={`ve-badge text-[10px] ${
                        feature.status === 'live'
                          ? 'border-ve-green/30 text-ve-green bg-ve-green/5'
                          : 'border-ve-border text-ve-muted_text'
                      }`}
                    >
                      {feature.version}
                    </span>
                  </div>

                  <h3 className="font-display font-700 text-ve-text mb-2 text-base">
                    {feature.title}
                  </h3>
                  <p className="text-ve-muted_text text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
