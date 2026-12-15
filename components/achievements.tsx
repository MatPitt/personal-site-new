"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Trophy, Award } from "lucide-react"

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

const achievements = [
  {
    icon: Trophy,
    title: "Salesforce GenAI Hackathon Winner",
    description: "Won the Salesforce GenAI Hackathon for developing an AI solution that uses OCR and AI to facilitate document processing and faster uploads. The hackathon features more than 25 engineering and product teams competing to build innovative AI-powered solutions within Salesforce's ecosystem.",
    year: "2024",
  },
  {
    icon: Award,
    title: "Systems and methods for automated pattern detection in service tickets Patent",
    description: "I was part of the original team that developed and patented innovative methods for automated pattern detection in service tickets, enhancing issue resolution efficiency.",
    year: "2023",
  },
  {
    icon: Award,
    title: "Intern Project of the Year",
    description: "Designed and implemented a new software tool that enabled engineers to search for documentation across multiple internal systems, simultaneously improving efficiency and reducing time spent searching by 30%.",
    year: "2022",
  }
]

export function Achievements() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Achievements</h2>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Key milestones and recognitions throughout my career journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: SMOOTH_EASE }}
                className="h-full"
              >
                <Card className="relative h-full overflow-hidden p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/35 border-border/80 group">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{achievement.title}</h3>
                        <span className="text-sm text-muted-foreground whitespace-nowrap">{achievement.year}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-sm">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
