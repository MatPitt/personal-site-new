"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { ArrowDown } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/icons"
import { RollingText } from "@/components/text/rolling-text"
import { CyclingText } from "@/components/text/cycling-text"

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  })

  const avatarY = useTransform(smoothProgress, [0, 1], [0, 70])
  const avatarOpacity = useTransform(smoothProgress, [0, 0.65], [1, 0])

  const titleY = useTransform(smoothProgress, [0, 1], [0, 130])
  const titleOpacity = useTransform(smoothProgress, [0, 0.6], [1, 0])

  const subtitleY = useTransform(smoothProgress, [0, 1], [0, 90])
  const subtitleOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0])

  const descY = useTransform(smoothProgress, [0, 1], [0, 55])
  const descOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0])

  const arrowOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <motion.div
          style={{ y: avatarY, opacity: avatarOpacity }}
          initial={{ opacity: 0, scale: 0.88, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="flex justify-center mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-border/80 shadow-xl bg-background ring-1 ring-primary/10 transition-shadow duration-300 hover:shadow-2xl"
          >
            <Image
              src="/logos/Memoji.jpg"
              alt="Foto de perfil - Mateo Pitarch"
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: SMOOTH_EASE }}
        >
          <RollingText
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-balance"
            text="Mateo Pitarch"
            inView={true}
            inViewOnce={false}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          />
        </motion.div>

        <motion.div
          style={{ y: subtitleY, opacity: subtitleOpacity }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: SMOOTH_EASE }}
          className="flex items-center justify-center gap-3"
        >
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full hover:bg-muted transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            asChild
          >
            <a href="https://github.com/MatPitt" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Icons.github className="h-5 w-5" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full hover:bg-muted transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            asChild
          >
            <a href="https://www.linkedin.com/in/mateo-pitarch-575b78172/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Icons.linkedin className="h-5 w-5" />
            </a>
          </Button>
        </motion.div>

        <motion.p
          style={{ y: subtitleY, opacity: subtitleOpacity }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: SMOOTH_EASE }}
          className="text-xl md:text-2xl lg:text-3xl font-light tracking-wide"
        >
          <CyclingText
            words={["Software", "Solutions", "Product", "Customer"]}
            interval={3000}
          /> Engineer
          <span className="block mt-2 text-lg md:text-xl text-muted-foreground/70">📍 Buenos Aires, Argentina</span>
        </motion.p>

        <motion.p
          style={{ y: descY, opacity: descOpacity }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: SMOOTH_EASE }}
          className="text-base md:text-lg lg:text-xl text-muted-foreground/80 max-w-3xl mx-auto leading-relaxed text-pretty"
        >
          Hi! My name is Mateo and I am an engineer from Argentina. I love working with technology across different areas, working with cross team collaboration and different people. I also enjoy being the nexus between the technical side and the business side as well. I have worked in different areas, roles and industries, always looking to deliver value and learn. I love building and creating innovative solutions using tech. I worked in different places including Google, DevRev, Salesforce, MercadoLibre, MuleSoft, and JP Morgan
        </motion.p>
      </div>

      <motion.div
        style={{ opacity: arrowOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground/80" />
        </motion.div>
      </motion.div>
    </section>
  )
}
