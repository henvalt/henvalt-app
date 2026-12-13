"use client"

import type React from "react"
import { useRef, useState } from "react"
import { motion, useMotionTemplate, useMotionValue } from "framer-motion"
import { cn } from "@/lib/utils"

type BentoCardProps = {
  children: React.ReactNode
  className?: string
  /** background opacity tone of the glass cell */
  tone?: "intake" | "console" | "plain"
}

export function BentoCard({ children, className, tone = "plain" }: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const [hovered, setHovered] = useState(false)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(124,58,237,0.18), transparent 65%)`
  const borderGlow = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.22), transparent 60%)`

  const bg =
    tone === "console"
      ? "rgba(9, 9, 11, 0.45)"
      : tone === "intake"
        ? "rgba(9, 9, 11, 0.35)"
        : "rgba(9, 9, 11, 0.4)"

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6, scale: 1.008, borderColor: "rgba(255,255,255,0.15)" }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn(
        "gpu-layer group relative overflow-hidden rounded-2xl border border-white/[0.04] backdrop-blur-lg",
        className,
      )}
      style={{ background: bg }}
    >
      {/* moving border highlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderGlow,
          maskImage:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />
      {/* internal spotlight wash */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
