"use client"

import { BentoCard } from "@/components/bento-card"
import { Activity, CheckCircle2, Download } from "lucide-react"

export function PipelineModule() {
  return (
    <BentoCard tone="intake" className="p-6 sm:p-7">
      {/* Raw style override: fiber-optic energy packet flow */}
      <style>{`@keyframes fiberOpticFlow { to { stroke-dashoffset: -120; } }`}</style>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3
            className="text-lg font-bold text-foreground"
            style={{ letterSpacing: "-0.04em" }}
          >
            Stellar Network Pipeline
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Fiber-optic event routing · live
          </p>
        </div>
        <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
      </div>

      <div className="relative">
        {/* SVG fiber-optic lines connecting the nodes */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cosmicPulseGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {/* Intake -> Matrix */}
          <path
            d="M 70 48 C 160 48, 160 120, 200 120"
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="8, 20"
            style={{ animation: "fiberOpticFlow 1s linear infinite", stroke: "url(#cosmicPulseGradient)" }}
          />
          {/* Matrix -> Success */}
          <path
            d="M 200 120 C 240 120, 240 192, 330 192"
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="8, 20"
            style={{ animation: "fiberOpticFlow 1s linear infinite", stroke: "url(#cosmicPulseGradient)" }}
          />
          {/* Intake -> Success direct */}
          <path
            d="M 70 48 C 120 130, 200 192, 330 192"
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="8, 20"
            opacity="0.45"
            style={{ animation: "fiberOpticFlow 1.4s linear infinite", stroke: "url(#cosmicPulseGradient)" }}
          />
        </svg>

        {/* Infrastructure panels */}
        <div className="relative z-10 space-y-3">
          <PipelineNode
            icon={<Download className="h-4 w-4" />}
            label="Intake Gateway"
            meta="ingesting"
            accent="indigo"
          />

          {/* Optimization matrix grid */}
          <div className="ml-8 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-foreground/80">
              <Activity className="h-3.5 w-3.5 text-[var(--cosmic-violet)]" aria-hidden="true" />
              Optimization Matrix
            </div>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="aspect-square rounded-[3px]"
                  style={{
                    background:
                      i % 5 === 0
                        ? "rgba(6,182,212,0.55)"
                        : i % 3 === 0
                          ? "rgba(124,58,237,0.4)"
                          : "rgba(255,255,255,0.05)",
                    animation: `supernovaPulse ${2 + (i % 4)}s ease-in-out ${i * 0.04}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="ml-16">
            <PipelineNode
              icon={<CheckCircle2 className="h-4 w-4" />}
              label="Success Terminal"
              meta="reclaimed"
              accent="emerald"
            />
          </div>
        </div>
      </div>
    </BentoCard>
  )
}

function PipelineNode({
  icon,
  label,
  meta,
  accent,
}: {
  icon: React.ReactNode
  label: string
  meta: string
  accent: "indigo" | "emerald"
}) {
  const color = accent === "emerald" ? "var(--cosmic-emerald)" : "var(--cosmic-indigo)"
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-black/30 px-3.5 py-3 backdrop-blur-sm">
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg"
          style={{ color, background: "rgba(255,255,255,0.04)" }}
        >
          {icon}
        </span>
        <span className="text-sm font-medium text-foreground" style={{ letterSpacing: "-0.02em" }}>
          {label}
        </span>
      </div>
      <span
        className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
        style={{ color, background: "rgba(255,255,255,0.03)" }}
      >
        {meta}
      </span>
    </div>
  )
}
