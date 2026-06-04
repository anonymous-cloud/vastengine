import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Layers, Upload } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-gradient-radial from-ve-accent/8 via-transparent to-transparent pointer-events-none" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ve-accent/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8"
          >
            <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5">
              <span className="glow-dot scale-75" />
              Version 1.0 — Now Live
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-6xl md:text-8xl font-800 leading-[0.95] tracking-tight mb-6 text-balance"
          >
            Build,{' '}
            <span className="relative inline-block">
              <span className="gradient-text">Upload,</span>
            </span>
            <br />
            Scale.
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-ve-muted_text text-lg md:text-xl max-w-2xl leading-relaxed mb-10"
          >
            A modern platform for scalable file management and future-ready engineering solutions. Built for performance. Designed for growth.

Engineered & Developed by Abhishek Pratap Sing
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/upload" className="ve-btn-primary">
              <Upload size={16} />
              Explore Platform
              <ArrowRight size={14} />
            </Link>
            <Link to="/engineering" className="ve-btn-ghost">
              <Layers size={16} />
              View Architecture
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-16 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              { label: 'Avg Upload Speed', value: '240 MB/s' },
              { label: 'API Response', value: '< 80ms' },
              { label: 'Architecture', value: 'Modular' },
              { label: 'Versions Planned', value: '6+' },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display font-700 text-2xl text-ve-accent">{value}</span>
                <span className="text-ve-muted_text text-xs mt-0.5">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating visual element */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-96"
        >
          <div className="ve-card animate-float">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-ve-muted_text">SYSTEM STATUS</span>
              <span className="ve-badge border-ve-green/30 text-ve-green bg-ve-green/5">
                <span className="glow-dot scale-75" /> All systems operational
              </span>
            </div>

            {[
              { service: 'Upload API', status: 'online', latency: '42ms' },
              { service: 'File Storage', status: 'online', latency: '18ms' },
              { service: 'PostgreSQL', status: 'online', latency: '5ms' },
              { service: 'Job Queue', status: 'planned', latency: 'v2' },
              { service: 'Analytics', status: 'planned', latency: 'v3' },
            ].map(({ service, status, latency }) => (
              <div
                key={service}
                className="flex items-center justify-between py-2.5 border-b border-ve-border last:border-0"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      status === 'online'
                        ? 'bg-ve-green shadow-[0_0_6px_#00FF88]'
                        : 'bg-ve-muted_text'
                    }`}
                  />
                  <span className="text-sm text-ve-text font-500">{service}</span>
                </div>
                <span
                  className={`text-xs font-mono ${
                    status === 'online' ? 'text-ve-green' : 'text-ve-muted_text'
                  }`}
                >
                  {latency}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
