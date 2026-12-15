"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "@/components/theme-provider"

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  radius: number
  depth: number
  alpha: number
  twinkleSpeed: number
  twinklePhase: number
  tinted: boolean
}

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)
  const redrawStaticRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    themeRef.current = theme
    redrawStaticRef.current?.()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let prefersReducedMotion = reducedMotionQuery.matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let animationFrameId: number | null = null
    let lastTime = performance.now()
    let lastScrollY = window.scrollY

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    }

    const createParticles = () => {
      const isMobile = width < 768
      const areaFactor = (width * height) / (1440 * 900)
      const baseCount = isMobile ? 26 : Math.round(62 * Math.max(0.7, Math.min(areaFactor, 1.35)))

      particles = Array.from({ length: baseCount }, () => {
        const depth = 0.35 + Math.random() * 0.65
        // Gentle weightless drift (subtle upward + slight horizontal float)
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4
        const speed = (0.08 + Math.random() * 0.16) * depth
        const baseVx = Math.cos(angle) * speed
        const baseVy = Math.sin(angle) * speed

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          radius: (0.75 + Math.random() * 1.35) * depth,
          depth,
          alpha: 0.12 + Math.random() * 0.24 * depth,
          twinkleSpeed: 0.0005 + Math.random() * 0.0011,
          twinklePhase: Math.random() * Math.PI * 2,
          tinted: Math.random() < 0.24,
        }
      })
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()
    }

    const drawFrame = (now: number, animate: boolean) => {
      const dt = animate ? Math.min((now - lastTime) / 16.667, 2.5) : 0
      lastTime = now

      const currentScrollY = window.scrollY
      const scrollDelta = animate ? currentScrollY - lastScrollY : 0
      lastScrollY = currentScrollY

      ctx.clearRect(0, 0, width, height)

      const isDark = themeRef.current === "dark"
      const interactionRadius = width < 768 ? 105 : 150
      const interactionRadiusSq = interactionRadius * interactionRadius

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        let proximityBoost = 0

        if (animate) {
          // Very subtle organic sway
          const sway = Math.sin(now * 0.0004 + p.twinklePhase) * 0.004 * p.depth
          p.vx += (p.baseVx + sway - p.vx) * 0.035 * dt
          p.vy += (p.baseVy - p.vy) * 0.035 * dt

          // Soft cursor repulsion with smooth inertia
          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distSq = dx * dx + dy * dy

            if (distSq > 0.01 && distSq < interactionRadiusSq) {
              const dist = Math.sqrt(distSq)
              const falloff = 1 - dist / interactionRadius
              const force = falloff * falloff * 0.22 * p.depth * dt
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
              proximityBoost = falloff * 0.18
            }
          }

          // Clamp max velocity so movement stays serene
          const maxSpeed = 1.6 * p.depth
          const speedSq = p.vx * p.vx + p.vy * p.vy
          if (speedSq > maxSpeed * maxSpeed) {
            const scale = maxSpeed / Math.sqrt(speedSq)
            p.vx *= scale
            p.vy *= scale
          }

          p.x += p.vx * dt
          // Subtle parallax on scroll
          p.y += p.vy * dt - scrollDelta * 0.08 * p.depth

          // Wrap seamlessly around viewport
          const pad = 12
          if (p.x < -pad) p.x = width + pad
          else if (p.x > width + pad) p.x = -pad
          if (p.y < -pad) p.y = height + pad
          else if (p.y > height + pad) p.y = -pad
        }

        const twinkle = 0.72 + 0.28 * Math.sin(now * p.twinkleSpeed + p.twinklePhase)
        const baseAlpha = isDark ? p.alpha : p.alpha * 0.92
        const finalAlpha = Math.min(0.6, baseAlpha * twinkle + proximityBoost)

        let fillStyle: string
        if (isDark) {
          fillStyle = p.tinted
            ? `rgba(147, 197, 253, ${finalAlpha.toFixed(3)})`
            : `rgba(226, 232, 240, ${finalAlpha.toFixed(3)})`
        } else {
          fillStyle = p.tinted
            ? `rgba(59, 130, 246, ${(finalAlpha * 0.9).toFixed(3)})`
            : `rgba(71, 85, 105, ${finalAlpha.toFixed(3)})`
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = fillStyle
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      drawFrame(now, true)
      animationFrameId = window.requestAnimationFrame(loop)
    }

    const start = () => {
      if (animationFrameId !== null) return
      lastTime = performance.now()
      lastScrollY = window.scrollY
      if (prefersReducedMotion) {
        redrawStaticRef.current = () => drawFrame(performance.now(), false)
        drawFrame(lastTime, false)
        return
      }
      redrawStaticRef.current = null
      animationFrameId = window.requestAnimationFrame(loop)
    }

    const stop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
        animationFrameId = null
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop()
      } else {
        start()
      }
    }

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches
      stop()
      start()
    }

    resize()
    start()

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("mouseleave", handlePointerLeave)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange)

    return () => {
      stop()
      redrawStaticRef.current = null
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("mouseleave", handlePointerLeave)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
