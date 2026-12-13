'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Navbar() {
  return (
    <>
      {/* Announcement Bar */}
      <motion.div
        className="relative z-50 border-b border-white/[0.06] bg-black/60 backdrop-blur-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-2.5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span
              className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]"
              aria-hidden="true"
            />
            <span>HENVALT APEX v3.0 // Autonomous Recovery Pipeline</span>
          </div>
        </div>
      </motion.div>

      {/* Sticky Navigation Bar */}
      <motion.nav
        className="sticky top-0 z-40 border-b border-white/[0.06] bg-black/40 backdrop-blur-xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
            <span
              className="text-sm font-bold text-foreground"
              style={{ letterSpacing: '-0.07em' }}
            >
              HENVALT
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </Link>
            <Link
              href="/pricing"
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              href="/console"
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Console
            </Link>
          </div>

          {/* CTA Button */}
          <Link href="/signup" className="prism-border rounded-lg border border-[var(--cosmic-violet)] bg-gradient-to-r from-[var(--cosmic-violet)] to-[var(--cosmic-indigo)] px-4 py-2 text-xs font-semibold text-foreground transition-all hover:shadow-lg hover:shadow-[var(--cosmic-violet)]/30">
            Get Started
          </Link>
        </div>
      </motion.nav>
    </>
  )
}
