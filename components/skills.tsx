"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

const skillCategories = [
  {
    category: "AI & Agentic Systems",
    skills: [
      "Agent Management",
      "Agent Development",
      "MCP (Model Context Protocol)",
      "Agent Skills & Tooling",
      "Multi-Agent Orchestration",
      "AI Automation",
      "Prompt & Context Engineering",
      "LLM Integration & Evaluation",
      "Gemini Enterprise",
      "Agentforce",
    ],
  },
  {
    category: "Integrations, Migrations & Systems",
    skills: [
      "Enterprise Integrations",
      "Data & Platform Migrations",
      "API Architecture",
      "CRM & GTM Systems",
      "Workflow Automation",
      "Real-Time Data Sync",
      "Solutions Architecture",
      "AI Prototyping & PoCs",
    ],
  },
  {
    category: "Platforms & Modern Stack",
    skills: [
      "Google Cloud",
      "Google Workspace",
      "Salesforce Platform",
      "Python",
      "TypeScript",
      "Next.js & React",
      "GraphQL",
      "Vercel",
      "Docker",
      "v0",
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
}

const badgeVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.38, ease: SMOOTH_EASE },
  },
}

export function Skills() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Skills</h2>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Modern AI engineering, agentic workflows, migrations, and enterprise integration capabilities.
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: SMOOTH_EASE }}
            >
              <h3 className="text-xl font-semibold mb-4 text-muted-foreground">{category.category}</h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="flex flex-wrap gap-3"
              >
                {category.skills.map((skill) => (
                  <motion.div key={skill} variants={badgeVariants}>
                    <Badge
                      variant="outline"
                      className="text-sm py-2 px-4 bg-background/60 backdrop-blur-[2px] border-border/80 hover:border-primary/40 hover:bg-accent/80 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
