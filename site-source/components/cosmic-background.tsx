"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

type Star = {
  x: number
  y: number
  z: number
  px: number
  py: number
}

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // warp intensity (0 = calm drift, 1 = full hyperspace), smoothed with inertia
  const warpRef = useRef(0)
  const targetWarpRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let dpr = 1
    const STAR_COUNT = 230
    let stars: Star[] = []

    const rand = (min: number, max: number) => Math.random() * (max - min) + min

    const initStar = (s: Star) => {
      s.x = rand(-width, width)
      s.y = rand(-height, height)
      s.z = rand(0, width)
      s.px = s.x
      s.py = s.y
    }

    const buildStars = () => {
      stars = Array.from({ length: STAR_COUNT }, () => {
        const s: Star = { x: 0, y: 0, z: 0, px: 0, py: 0 }
        initStar(s)
        return s
      })
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      cx = width / 2
      cy = height / 2
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildStars()
    }

    resize()
    window.addEventListener("resize", resize)

    const onPointerMove = (e: PointerEvent) => {
      const p = pointerRef.current
      const dx = e.clientX - p.lastX
      const dy = e.clientY - p.lastY
      const velocity = Math.sqrt(dx * dx + dy * dy)
      p.lastX = e.clientX
      p.lastY = e.clientY
      p.x = e.clientX
      p.y = e.clientY
      // map velocity to a warp burst
      targetWarpRef.current = Math.min(1, velocity / 45)
    }
    window.addEventListener("pointermove", onPointerMove)

    let scrollTimer: ReturnType<typeof setTimeout> | null = null
    const onScroll = () => {
      targetWarpRef.current = 1
      if (scrollTimer) clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => {
        targetWarpRef.current = 0
      }, 120)
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    let raf = 0
    const baseSpeed = 0.6

    const render = () => {
      // inertia decay: warp eases toward target, target eases back to 0
      warpRef.current += (targetWarpRef.current - warpRef.current) * 0.08
      targetWarpRef.current += (0 - targetWarpRef.current) * 0.04
      const warp = warpRef.current

      // trailing fade for motion-blur streaks
      ctx.fillStyle = "rgba(0, 0, 0, " + (0.35 - warp * 0.22) + ")"
      ctx.fillRect(0, 0, width, height)

      const speed = baseSpeed + warp * 14

      for (const s of stars) {
        s.px = (s.x / s.z) * 320 + cx
        s.py = (s.y / s.z) * 320 + cy

        s.z -= speed
        if (s.z < 1) {
          initStar(s)
          s.z = width
          continue
        }

        const x = (s.x / s.z) * 320 + cx
        const y = (s.y / s.z) * 320 + cy

        if (x < 0 || x > width || y < 0 || y > height) continue

        const depth = 1 - s.z / width
        const size = Math.max(0.3, depth * 1.8)
        const alpha = Math.min(1, depth * 1.2)

        // color shift: distant stars silver, close stars cool indigo/teal
        const hue = 220 + depth * 40
        ctx.strokeStyle = `hsla(${hue}, 70%, ${70 + depth * 25}%, ${alpha})`
        ctx.fillStyle = `hsla(${hue}, 30%, ${85}%, ${alpha})`

        if (warp > 0.04) {
          // streak from previous to current position
          ctx.lineWidth = size
          ctx.beginPath()
          ctx.moveTo(s.px, s.py)
          ctx.lineTo(x, y)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!prefersReduced) raf = requestAnimationFrame(render)
    }

    if (prefersReduced) {
      // static field
      ctx.fillStyle = "#000000"
      ctx.fillRect(0, 0, width, height)
      for (const s of stars) {
        const x = (s.x / s.z) * 320 + cx
        const y = (s.y / s.z) * 320 + cy
        const depth = 1 - s.z / width
        ctx.fillStyle = `hsla(220, 30%, 85%, ${depth})`
        ctx.beginPath()
        ctx.arc(x, y, depth * 1.4, 0, Math.PI * 2)
        ctx.fill()
      }
    } else {
      raf = requestAnimationFrame(render)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", onScroll)
      if (scrollTimer) clearTimeout(scrollTimer)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Star-warp particle field */}
      <canvas ref={canvasRef} className="gpu-layer absolute inset-0" aria-hidden="true" />

      {/* Breathing gas nebulae */}
      <motion.div
        aria-hidden="true"
        className="gpu-layer absolute left-[-10%] top-[-15%] h-[55vw] w-[55vw] rounded-full"
        style={{
          background: "radial-gradient(circle, #4f46e5 0%, transparent 70%)",
          filter: "blur(150px)",
          opacity: 0.18,
        }}
        animate={{ scale: [1, 1.25, 0.95, 1], rotate: [0, 120, 240, 360] }}
        transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="gpu-layer absolute right-[-15%] top-[20%] h-[60vw] w-[60vw] rounded-full"
        style={{
          background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
          filter: "blur(150px)",
          opacity: 0.18,
        }}
        animate={{ scale: [1.1, 0.95, 1.25, 1.1], rotate: [360, 240, 120, 0] }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="gpu-layer absolute bottom-[-20%] left-[25%] h-[50vw] w-[50vw] rounded-full"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
          filter: "blur(150px)",
          opacity: 0.18,
        }}
        animate={{ scale: [0.95, 1.2, 1, 0.95], rotate: [0, -120, -240, -360] }}
        transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      {/* subtle vignette to deepen edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  )
}
