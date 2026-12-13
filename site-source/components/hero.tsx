"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const LINE_ONE = ["Deterministic", "Edge", "Infrastructure"]
const LINE_TWO = ["for", "Revenue", "Recovery."]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.03, delayChildren: 0.15 },
  },
}

const word = {
  hidden: { y: 60, opacity: 0, scale: 0.94 },
  show: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 320, damping: 30 },
  },
}

function AnimatedLine({ words, accentIndex }: { words: string[]; accentIndex?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span variants={container} className="flex flex-wrap justify-center gap-x-[0.25em]">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em]">
            <motion.span
              variants={word}
              className={`gpu-layer inline-block ${
                i === accentIndex ? "text-stardust" : "text-foreground"
              }`}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  )
}

export function Hero() {
  return (
    <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pb-20 pt-36 text-center sm:pt-44">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm"
      >
        <span className="beacon-pulse h-1.5 w-1.5 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
        Sub-28ms Intercept Latency · Multi-Region Failover
      </motion.div>

      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="font-sans text-5xl font-extrabold leading-[0.95] text-balance sm:text-6xl md:text-7xl"
        style={{ letterSpacing: "-0.07em" }}
      >
        <AnimatedLine words={LINE_ONE} />
        <AnimatedLine words={LINE_TWO} accentIndex={1} />
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        Intercept cart abandonment in sub-28ms across Stripe and Shopify before customer sessions
        drop. <span className="text-stardust font-medium">HENVALT</span> recovers lost revenue with
        deterministic edge infrastructure, real-time telemetry, and isolated recovery pipelines.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
      >
        <Link
          href="/demo"
          className="prism-border group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-foreground"
        >
          <span className="absolute inset-[1.5px] -z-[1] rounded-full bg-[#070709]" aria-hidden="true" />
          View Live Demo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-7 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-white/15 hover:text-foreground"
        >
          See Pricing
        </Link>
      </motion.div>
    </section>
  )
}
