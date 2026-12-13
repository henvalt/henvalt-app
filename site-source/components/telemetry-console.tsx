"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BentoCard } from "@/components/bento-card"

type LogKind = "ingest" | "matrix" | "reclaimed"

type LogLine = {
  id: number
  kind: LogKind
  text: string
}

const SEQUENCE: { kind: LogKind; text: string }[] = [
  { kind: "ingest", text: "[INGEST] Cosmic webhook caught from gateway payload parsing..." },
  { kind: "matrix", text: "[MATRIX] Analyzing metadata telemetry routing vectors..." },
  { kind: "reclaimed", text: "[RECLAIMED] Failure Prevented. Capitalized Volume: +$184.00" },
]

const KIND_COLOR: Record<LogKind, string> = {
  ingest: "var(--cosmic-teal)",
  matrix: "var(--cosmic-violet)",
  reclaimed: "var(--cosmic-emerald)",
}

export function TelemetryConsole() {
  const [lines, setLines] = useState<LogLine[]>([])
  const idRef = useRef(0)
  const stepRef = useRef(0)

  useEffect(() => {
    // seed initial lines so it isn't empty on load
    const seed: LogLine[] = SEQUENCE.map((s) => ({ id: idRef.current++, ...s }))
    setLines(seed)

    const interval = setInterval(() => {
      const next = SEQUENCE[stepRef.current % SEQUENCE.length]
      stepRef.current += 1
      setLines((prev) => {
        const updated = [...prev, { id: idRef.current++, ...next }]
        return updated.slice(-6)
      })
    }, 2200)

    return () => clearInterval(interval)
  }, [])

  return (
    <BentoCard tone="console" className="flex flex-col p-6 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/70" />
          </span>
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            telemetry://event-stream
          </span>
        </div>
        <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
      </div>

      <div
        className="relative h-[260px] overflow-hidden rounded-xl border border-white/[0.04] bg-black/40 p-4 font-mono text-[12px] leading-relaxed"
        aria-live="polite"
        aria-label="Live telemetry event stream"
      >
        <div className="flex h-full flex-col justify-end gap-1.5">
          <AnimatePresence initial={false} mode="popLayout">
            {lines.map((line) => {
              const color = KIND_COLOR[line.kind]
              const isReclaimed = line.kind === "reclaimed"
              return (
                <motion.div
                  key={line.id}
                  layout
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="gpu-layer flex items-start gap-2 whitespace-pre-wrap break-words"
                  style={
                    isReclaimed
                      ? {
                          color: "#10b981",
                          fontWeight: 600,
                          filter: "drop-shadow(0 0 12px rgba(16,185,129,0.55))",
                        }
                      : { color: "rgba(244,244,245,0.78)" }
                  }
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ background: color }}
                    aria-hidden="true"
                  />
                  <span>{line.text}</span>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
        {/* fade mask at top */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-12 rounded-t-xl"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)" }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Metric label="Events / s" value="12.4k" />
        <Metric label="Reclaimed" value="+$2.1M" accent />
        <Metric label="p99 ingest" value="3.2ms" />
      </div>
    </BentoCard>
  )
}

function Metric({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-lg border border-white/[0.04] bg-white/[0.015] px-3 py-2.5">
      <div
        className="font-mono text-sm font-semibold"
        style={{ color: accent ? "var(--cosmic-emerald)" : "var(--star-bright)" }}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  )
}
