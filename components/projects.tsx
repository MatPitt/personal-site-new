"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Project = {
  title: string
  description: string
  technologies: string[]
  demoUrl: string
  githubUrl: string
  image?: string
}

const projects: Project[] = [
  {
    title: "JuliiCocina",
    description:
      "Site for young chef Argentinian YouTuber specialized in cakes and desserts. Juli is close to reaching 1 million subscribers on her YouTube channel.",
    technologies: ["React", "Node.js", "v0"],
    demoUrl: "https://www.juliicocina.com/",
    githubUrl: "https://github.com/MatPitt/julii-cocina",
    image: "/images/juliCocinaLogo.png",
  },
  {
    title: "Globe Particle Visualizer",
    description:
      "Interactive 3D visualization of Earth using particle simulations and WebGL, featuring real-time rendering and smooth animations for an immersive experience.",
    technologies: ["JavaScript", "WebGL", "V0", "Three.js"],
    demoUrl: "https://v0-particle-explorer.vercel.app/",
    githubUrl: "https://github.com/MatPitt/v0-particles-globe",
    image: "/images/particlesLogo.png",
  },
  {
    title: "WhatsApp Car Sales Agent",
    description:
      "Intelligent conversational agent for automotive sales and customer support, powered by OpenAI, handling inquiries and providing personalized recommendations via WhatsApp.",
    technologies: ["Python", "Flask", "OpenAI", "Twilio"],
    demoUrl: "https://drive.google.com/file/d/1JaKH6zkfvBklifilmCZ7ADFeDaxhIdSz/view?usp=sharing",
    githubUrl: "#",
    image: "/images/WhatsppSalesAssistant.png",
  },
  {
    title: "Ads Metrics Equalizer",
    description: "Tool to compare and equalize ad metrics between different ad platforms.",
    technologies: ["React", "WebSockets", "V0"],
    demoUrl: "https://v0-modern-dashboard-design-eight-tau.vercel.app/",
    githubUrl: "#",
    image: "/images/metricsLogo.png",
  },
  {
    title: "Bakery Shop Web Site",
    description: "Basic e-commerce website for a bakery shop built with React and V0.",
    technologies: ["React", "WebSockets", "V0"],
    demoUrl: "https://v0-bakery-website-with-admin.vercel.app/",
    githubUrl: "https://github.com/MatPitt/bakery-app",
    image: "/images/bakery.png",
  },
  {
    title: "F1 Livery Design Studio - (Work in Progress)",
    description: "Interactive web application for designing and visualizing custom F1 car liveries in 3D. Features real-time preview and color customization options.",
    technologies: ["React", "Three.js", "V0", "TypeScript"],
    demoUrl: "https://x.com/mapitarc/status/1993839685362442544?s=20",
    githubUrl: "#",
    image: "/images/F1 Demo.png",
  },
    {
    title: "Matrix Image Converter",
    description: "A web app that converts images and videos into matrix like using green digital rain",
    technologies: ["React", "Three.js", "V0", "TypeScript"],
    demoUrl: "https://x.com/mapitarc/status/1993835917069766914?s=20",
    githubUrl: "https://v0.app/templates/matrix-image-converter-DBlbVK1RDai",
    image: "/images/MatrixDemo.png",
  },
]

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: SMOOTH_EASE }}
      className="h-full"
    >
      <Card
        className="relative h-full overflow-hidden p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/35 border-border/80 group"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(59,130,246,0.10), transparent 65%)`,
          }}
        />

        <div className="relative z-10 flex h-full flex-col space-y-4">
          {project.image ? (
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border/70 bg-muted/20">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-lg border border-border/70 bg-muted/30 text-sm text-muted-foreground">
              Preview coming soon
            </div>
          )}

          <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground flex-1">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <Button size="sm" variant="outline" className="flex-1 bg-transparent group/btn" asChild>
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110" />
                Demo
              </a>
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent group/btn" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110" />
                Code
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section className="py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Projects</h2>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Some of my recent work and projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: SMOOTH_EASE }}
          className="mt-16 text-center"
        >
          <p className="mb-4 text-muted-foreground">More projects coming soon...</p>
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/MatPitt" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              View All on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
