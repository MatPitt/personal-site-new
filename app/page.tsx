"use client"

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Achievements } from "@/components/achievements"
import { Projects } from "@/components/projects"
import { ThemeProvider } from "@/components/theme-provider"
import { AmbientParticles } from "@/components/ambient-particles"

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-primary/60 via-primary to-primary/60"
    />
  )
}

export default function Home() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <ScrollProgressBar />
        <AmbientParticles />
        <main className="relative z-10 min-h-screen">
          <Hero />
          <Experience />
          <Achievements />
          <Skills />
          <Projects />
        </main>
      </MotionConfig>
    </ThemeProvider>
  )
}
