'use client'

import { motion } from 'framer-motion'
import { CosmicBackground } from '@/components/cosmic-background'
import { Hero } from '@/components/hero'
import { PipelineModule } from '@/components/pipeline-module'
import { TelemetryConsole } from '@/components/telemetry-console'

export default function Page() {
  return (
    <div className="relative min-h-[calc(100vh-200px)] overflow-x-hidden bg-black text-foreground">
      <CosmicBackground />

      <Hero />

      {/* Bento mesh: pipeline + telemetry console */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <PipelineModule />
          <TelemetryConsole />
        </motion.div>
      </section>
    </div>
  )
}
