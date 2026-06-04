import { motion } from 'framer-motion'
import { useState } from 'react'
import { Github, Linkedin, Mail, Send, Zap } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="py-32 relative">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-ve-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-4">
              About VastEngine
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-800 leading-tight mt-4 mb-6">
              Engineering vision
              <br />
              <span className="text-ve-muted_text font-400">over quick demos.</span>
            </h2>
            <div className="space-y-4 text-ve-muted_text text-base leading-relaxed">
              <p>
                VastEngine isn't a tutorial project. It's an evolving engineering product — designed
                with the same architectural discipline you'd find at a Series-B startup.
              </p>
              <p>
                Every decision is deliberate: the layered backend, the abstracted storage adapter, the
                modular React component system. Nothing is tightly coupled. Everything can be replaced
                or upgraded independently.
              </p>
              <p>
                The goal is to build something I'm proud to show to engineering managers, recruiters, and
                future collaborators — a living product that demonstrates real systems thinking.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { label: 'Clean Architecture', desc: 'Separation of concerns throughout' },
                { label: 'Future-First', desc: 'Designed for 6-version expansion' },
                { label: 'Production Quality', desc: 'Code that ships, not just demos' },
              ].map(({ label, desc }) => (
                <div key={label} className="p-4 rounded-xl border border-ve-border bg-ve-surface">
                  <div className="font-display font-700 text-ve-text text-sm mb-1">{label}</div>
                  <div className="text-ve-muted_text text-xs">{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="ve-card">
              <div className="font-mono text-xs text-ve-muted_text mb-4">// Core principles</div>
              {[
                { principle: 'Modularity', detail: 'Every service is independently deployable' },
                { principle: 'Observability', detail: 'Logs, metrics, and traces from day one' },
                { principle: 'Resilience', detail: 'Failures are handled, not ignored' },
                { principle: 'Developer UX', detail: 'Docs, types, and DX are first-class' },
                { principle: 'Incremental', detail: 'Ship fast, iterate with intent' },
              ].map(({ principle, detail }, i) => (
                <div key={principle} className="flex items-start gap-3 py-3 border-b border-ve-border last:border-0">
                  <span className="font-mono text-xs text-ve-accent mt-0.5 w-4 flex-shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="font-display font-700 text-ve-text text-sm">{principle}</div>
                    <div className="text-ve-muted_text text-xs mt-0.5">{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production: call backend API
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-ve-border to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ve-surface/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-4">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-800 leading-tight mt-4 mb-4">
              Let's build{' '}
              <span className="text-ve-muted_text font-400">something great.</span>
            </h2>
            <p className="text-ve-muted_text text-lg mb-8">
              Interested in VastEngine, collaboration, or engineering discussions? I'm always open to
              conversations about systems, architecture, and product.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-ve-border hover:border-ve-accent/30 hover:bg-ve-surface transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ve-muted flex items-center justify-center group-hover:bg-ve-accent/10 transition-colors">
                  <Github size={18} className="text-ve-muted_text group-hover:text-ve-accent transition-colors" />
                </div>
                <div>
                  <div className="font-display font-700 text-ve-text text-sm">GitHub</div>
                  <div className="text-ve-muted_text text-xs">github.com/yourhandle</div>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-ve-border hover:border-ve-accent/30 hover:bg-ve-surface transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ve-muted flex items-center justify-center group-hover:bg-ve-accent/10 transition-colors">
                  <Linkedin size={18} className="text-ve-muted_text group-hover:text-ve-accent transition-colors" />
                </div>
                <div>
                  <div className="font-display font-700 text-ve-text text-sm">LinkedIn</div>
                  <div className="text-ve-muted_text text-xs">linkedin.com/in/yourname</div>
                </div>
              </a>

              <a
                href="mailto:hello@vastengine.dev"
                className="flex items-center gap-4 p-4 rounded-xl border border-ve-border hover:border-ve-accent/30 hover:bg-ve-surface transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ve-muted flex items-center justify-center group-hover:bg-ve-accent/10 transition-colors">
                  <Mail size={18} className="text-ve-muted_text group-hover:text-ve-accent transition-colors" />
                </div>
                <div>
                  <div className="font-display font-700 text-ve-text text-sm">Email</div>
                  <div className="text-ve-muted_text text-xs">hello@vastengine.dev</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="ve-card">
              <h3 className="font-display font-700 text-ve-text mb-6">Send a message</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-ve-muted_text mb-1.5">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="ve-input"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-ve-muted_text mb-1.5">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="ve-input"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-ve-muted_text mb-1.5">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="ve-input resize-none"
                    rows={5}
                    placeholder="Tell me about your project, question, or idea..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className={`ve-btn-primary w-full justify-center ${
                    sent ? 'bg-ve-green text-ve-bg' : ''
                  }`}
                >
                  {sent ? (
                    'Message sent!'
                  ) : (
                    <>
                      <Send size={14} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
