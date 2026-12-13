'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface TelemetryLine {
  label: string
  text: string
  tone: 'neutral' | 'violet' | 'teal' | 'emerald'
}

const lines: TelemetryLine[] = [
  { label: '[INGEST]', text: 'Shopify webhook received // cart_9021 abandoned', tone: 'neutral' },
  { label: '[GROQ]', text: 'Generating intent-aware recovery response', tone: 'violet' },
  { label: '[TWILIO]', text: 'Dispatching WhatsApp message // session live', tone: 'teal' },
]

export default function DemoPage() {
  const [running, setRunning] = useState(false)
  const [visibleLines, setVisibleLines] = useState<TelemetryLine[]>([])

  const triggerSimulation = () => {
    setRunning(true)
    setVisibleLines([])
    lines.forEach((line, index) => {
      window.setTimeout(() => setVisibleLines((current) => [...current, line]), index * 700)
    })
    window.setTimeout(() => setRunning(false), lines.length * 700 + 350)
  }

  return (
    <main className="relative min-h-[calc(100vh-200px)] overflow-hidden bg-black text-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:42px_42px]" />
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--cosmic-teal)]">Interactive pipeline // sandbox mode</p>
          <h1 className="mt-5 text-balance text-5xl font-extrabold tracking-[-0.07em] sm:text-7xl">See an abandoned checkout recover in real time.</h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">Trigger a synthetic Shopify event and watch HENVALT route intent, generate a response, and dispatch a WhatsApp recovery session.</p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rounded-2xl border border-white/[0.07] bg-[#08080a]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
              <div><p className="font-mono text-xs text-muted-foreground">TELEMETRY / RECOVERY_PIPELINE</p><p className="mt-1 text-sm text-foreground">Deterministic event simulator</p></div>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--cosmic-emerald)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--cosmic-emerald)]" />{running ? 'processing' : 'standby'}</span>
            </div>
            <div className="mt-6 min-h-64 rounded-xl border border-white/[0.05] bg-black/70 p-4 font-mono text-xs leading-7">
              <p className="text-zinc-600">// click trigger to start a synthetic checkout event</p>
              <AnimatePresence initial={false}>
                {visibleLines.map((line) => <motion.p key={line.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={line.tone === 'violet' ? 'text-[var(--cosmic-violet)]' : line.tone === 'teal' ? 'text-[var(--cosmic-teal)]' : line.tone === 'emerald' ? 'text-[var(--cosmic-emerald)]' : 'text-zinc-300'}><span className="mr-2 text-zinc-600">{new Date().toLocaleTimeString()}</span>{line.label} {line.text}</motion.p>)}
              </AnimatePresence>
            </div>
            <button type="button" onClick={triggerSimulation} disabled={running} className="mt-6 inline-flex w-full items-center justify-center rounded-lg border border-[var(--cosmic-violet)]/50 bg-[var(--cosmic-violet)]/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition hover:bg-[var(--cosmic-violet)]/20 disabled:cursor-wait disabled:opacity-50">{running ? 'Pipeline processing…' : 'Trigger Test Checkout Abandonment'}</button>
          </div>

          <div className="flex items-center justify-center rounded-2xl border border-white/[0.07] bg-[#08080a]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="w-full max-w-xs overflow-hidden rounded-[2rem] border border-white/10 bg-[#111115] shadow-2xl">
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cosmic-teal)]/10 font-mono text-xs text-[var(--cosmic-teal)]">H</div><div><p className="text-sm font-medium">HENVALT AI</p><p className="font-mono text-[10px] text-[var(--cosmic-emerald)]">WhatsApp session</p></div></div>
              <div className="space-y-4 px-5 py-8"><p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white/[0.06] p-4 text-sm leading-relaxed text-zinc-200">Hi Sarah — we held the Midnight Black Jacket in your cart. I can apply 10% off and take you straight back to checkout.</p><button type="button" className="w-full rounded-lg border border-[var(--cosmic-teal)]/40 bg-[var(--cosmic-teal)]/10 px-4 py-3 text-sm font-semibold text-[var(--cosmic-teal)]">Claim 10% Off</button><p className="text-center font-mono text-[10px] uppercase tracking-wider text-zinc-600">powered by HENVALT recovery agents</p></div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:flex-row"><p className="text-sm text-muted-foreground">Ready to deploy on your store?</p><Link href="/signup" className="rounded-lg bg-foreground px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background transition hover:opacity-90">Start 14-Day Free Trial →</Link></div>
      </section>
    </main>
  )
}
