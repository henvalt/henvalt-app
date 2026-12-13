"use client"

import { BentoCard } from "@/components/bento-card"
import { Check } from "lucide-react"

const FEATURES = [
  "Unlimited edge actions",
  "Fully isolated pipelines",
  "Instant telemetry ingestion",
  "Real-time failure reclamation",
  "Cosmic webhook routing matrix",
  "Priority infrastructure SLAs",
]

export function Pricing() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="mb-12 text-center">
        <h2
          className="text-3xl font-bold text-foreground sm:text-4xl text-balance"
          style={{ letterSpacing: "-0.06em" }}
        >
          One tier. Total <span className="text-stardust">stratosphere</span> access.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground">
          Enterprise-grade ingestion at a fixed global rate. No usage cliffs, no surprise
          metering — just continuous telemetry at scale.
        </p>
      </div>

      <div className="mx-auto max-w-md">
        <BentoCard className="p-8">
          <div className="mb-6 flex items-center justify-between">
            <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--cosmic-teal)]">
              Enterprise Tier
            </span>
            <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
          </div>

          <div className="flex items-end gap-1.5">
            <span
              className="text-5xl font-extrabold text-foreground"
              style={{ letterSpacing: "-0.07em" }}
            >
              $27
            </span>
            <span className="mb-1.5 text-sm text-muted-foreground">/month</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Fixed global price · billed monthly</p>

          <ul className="mt-7 space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-foreground/85">
                <span
                  className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ background: "rgba(16,185,129,0.12)" }}
                >
                  <Check className="h-3 w-3 text-[var(--cosmic-emerald)]" aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="prism-border group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground"
          >
            <span className="absolute inset-[1.5px] -z-[1] rounded-full bg-[#070709]" aria-hidden="true" />
            Provision infrastructure
          </button>
        </BentoCard>
      </div>
    </section>
  )
}
