"use client"

import { Terminal } from "lucide-react"
import { motion } from "framer-motion"

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="gpu-layer fixed inset-x-0 top-0 z-50 border-b border-white/[0.03] bg-black/20 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Branding */}
        <div className="flex items-center gap-2.5">
          <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
          <span
            className="font-sans text-sm font-bold text-foreground"
            style={{ letterSpacing: "-0.07em" }}
          >
            HENVALT
          </span>
        </div>

        {/* Launch Terminal control */}
        <button
          type="button"
          className="prism-border group inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:text-foreground"
        >
          <span className="absolute inset-[1px] -z-[1] rounded-full bg-[#050507]" aria-hidden="true" />
          <Terminal className="h-3.5 w-3.5 text-[var(--cosmic-teal)]" aria-hidden="true" />
          <span style={{ letterSpacing: "-0.02em" }}>Launch Terminal</span>
        </button>
      </div>
    </motion.header>
  )
}
