import { Outlet, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'

const navLinks = [
  { to: '/', label: 'Platform' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/upload', label: 'Upload' },
  { to: '/engineering', label: 'Engineering' },
]

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-ve-bg flex flex-col">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-ve-border/50 backdrop-blur-xl bg-ve-bg/80">
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-ve-accent flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_#00D4FF60]">
              <Zap size={16} className="text-ve-bg" fill="currentColor" />
            </div>
            <span className="font-display font-700 text-ve-text text-lg tracking-tight">
              Vast<span className="text-ve-accent">Engine</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'px-4 py-2 text-sm rounded-lg transition-all duration-200 font-500',
                  location.pathname === link.to
                    ? 'text-ve-accent bg-ve-accent/10'
                    : 'text-ve-muted_text hover:text-ve-text hover:bg-ve-muted'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-mono text-ve-green">
              <span className="glow-dot" />
              v1.0 live
            </div>
            <Link to="/upload" className="ve-btn-primary text-xs py-2">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-ve-muted_text hover:text-ve-text transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-ve-border bg-ve-surface px-6 py-4 flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  'px-4 py-3 text-sm rounded-lg transition-all duration-200 font-500',
                  location.pathname === link.to
                    ? 'text-ve-accent bg-ve-accent/10'
                    : 'text-ve-muted_text hover:text-ve-text'
                )}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-ve-border mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-lg bg-ve-accent flex items-center justify-center">
                  <Zap size={14} className="text-ve-bg" fill="currentColor" />
                </div>
                <span className="font-display font-700 text-ve-text">
                  Vast<span className="text-ve-accent">Engine</span>
                </span>
              </div>
              <p className="text-ve-muted_text text-sm max-w-xs">
                A modern platform for scalable file management and future-ready engineering.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm">
              <Link to="/" className="text-ve-muted_text hover:text-ve-accent transition-colors">Platform</Link>
              <Link to="/dashboard" className="text-ve-muted_text hover:text-ve-accent transition-colors">Dashboard</Link>
              <Link to="/upload" className="text-ve-muted_text hover:text-ve-accent transition-colors">Upload</Link>
              <Link to="/engineering" className="text-ve-muted_text hover:text-ve-accent transition-colors">Engineering</Link>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border border-ve-border flex items-center justify-center text-ve-muted_text hover:text-ve-accent hover:border-ve-accent/50 transition-all duration-200"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border border-ve-border flex items-center justify-center text-ve-muted_text hover:text-ve-accent hover:border-ve-accent/50 transition-all duration-200"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:hello@vastengine.dev"
                className="w-9 h-9 rounded-lg border border-ve-border flex items-center justify-center text-ve-muted_text hover:text-ve-accent hover:border-ve-accent/50 transition-all duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-ve-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ve-muted_text">
            <span>© 2025 VastEngine. Built with precision.</span>
            <span className="font-mono">v1.0.0 — Node.js · React · PostgreSQL</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
