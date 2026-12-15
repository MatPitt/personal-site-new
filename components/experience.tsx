"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Icons } from "@/components/icons"

type GlowConfig = {
  aura: string
  inner: string
  hoverBorder: string
  hoverShadow: string
}

type Experience = {
  company: string
  logo: string
  role: string
  period: string
  bullets: string[]
  technologies: string[]
  glow: GlowConfig
  subRoles?: { role: string; period: string }[]
  additionalBullets?: string[]
}

const experiences: Experience[] = [
  {
    company: "Google",
    logo: "/logos/google.png",
    role: "Customer Engineer",
    period: "2026 - Present",
    bullets: [
      "Member of the Google Cloud Customer Engineering team, providing technical expertise and support to customers across different industries.",
      "Designing and implementing end-to-end solutions for customers using Google Cloud's AI, Gemini and GWS products.",
      "Created GEN-AI based agents to automate customer workflows using Gemini Enterprise and Google Workspace tools.",
    ],
    technologies: ["Python", "Gemini Enterprise", "Google Cloud", "GWS"],
    glow: {
      aura: "linear-gradient(125deg, rgba(66,133,244,0.45), rgba(234,67,53,0.38), rgba(251,188,5,0.40), rgba(52,168,83,0.45))",
      inner:
        "radial-gradient(circle at 0% 0%, rgba(66,133,244,0.10), transparent 45%), radial-gradient(circle at 100% 0%, rgba(234,67,53,0.08), transparent 45%), radial-gradient(circle at 100% 100%, rgba(251,188,5,0.09), transparent 45%), radial-gradient(circle at 0% 100%, rgba(52,168,83,0.09), transparent 45%)",
      hoverBorder: "group-hover:border-[#4285F4]/40 dark:group-hover:border-[#4285F4]/45",
      hoverShadow: "group-hover:shadow-[0_12px_36px_-10px_rgba(66,133,244,0.22)] dark:group-hover:shadow-[0_12px_38px_-10px_rgba(66,133,244,0.28)]",
    },
  },
  {
    company: "DevRev",
    logo: "/logos/devrevBig.png",
    role: "Applied AI Solutions Engineer",
    period: "2025 - 2026",
    bullets: [
      "Built AI-driven demos and PoCs, increasing technical win rate during sales cycles.",
      "Worked on fine tuning prompts and optimizing LLM integrations for customer solutions.",
      "Designed customer-facing integrations and automation workflows, data migration and sync from other platforms.",
      "Partnered with Product & GTM teams to translate feedback into roadmap improvements and new AI features.",
    ],
    technologies: ["Python", "TypeScript", "AI/ML", "GraphQL"],
    glow: {
      aura: "linear-gradient(135deg, rgba(10,10,10,0.45), rgba(38,38,38,0.35), rgba(0,0,0,0.50))",
      inner:
        "radial-gradient(circle at 18% 12%, rgba(0,0,0,0.07), transparent 55%), radial-gradient(circle at 85% 90%, rgba(15,15,15,0.08), transparent 55%)",
      hoverBorder: "group-hover:border-neutral-900/45 dark:group-hover:border-neutral-500/45",
      hoverShadow:
        "group-hover:shadow-[0_16px_42px_-6px_rgba(0,0,0,0.36)] dark:group-hover:shadow-[0_18px_48px_-4px_rgba(0,0,0,0.95),0_0_24px_-6px_rgba(255,255,255,0.12)]",
    },
  },
  {
    company: "Salesforce",
    logo: "/logos/Salesforce.com_logo.svg.png",
    role: "Software Engineer",
    period: "2021 - 2025",
    bullets: [
      "Prototyped and validated new Salesforce features with Product and Solutions Engineering.",
      "Designed an AI-OCR data import prototype used by GTM teams for early customer testing.",
      "Shipped full-stack features for Salesforce Starter (SMB CRM) to enhance UX and adoption.",
      "Built an internal search engine (Python + APIs) unifying documentation across Drive, Quip, Confluence & GitHub used by more than 15 engineering teams.",
      "Mentored and hosted two interns and delivered GraphQL APIs & automated tests (TypeScript).",
    ],
    technologies: ["Salesforce Platform", "JavaScript", "Python", "AI/ML"],
    glow: {
      aura: "linear-gradient(135deg, rgba(0,161,224,0.46), rgba(56,189,248,0.36), rgba(14,165,233,0.42))",
      inner:
        "radial-gradient(circle at 15% 15%, rgba(0,161,224,0.12), transparent 55%), radial-gradient(circle at 85% 85%, rgba(56,189,248,0.08), transparent 50%)",
      hoverBorder: "group-hover:border-[#00A1E0]/45 dark:group-hover:border-[#38BDF8]/45",
      hoverShadow:
        "group-hover:shadow-[0_14px_38px_-10px_rgba(0,161,224,0.28)] dark:group-hover:shadow-[0_14px_40px_-10px_rgba(0,161,224,0.32)]",
    },
    subRoles: [{
      role: "Member of Technical Staff",
      period: "2024 - 2025",
    },
    {
      role: "Associate Member of Technical Staff",
      period: "2022 - 2023",
    },
    {
      role: "Intern",
      period: "2021 - 2022",
    },
    ]
  },
  {
    company: "MercadoLibre",
    logo: "/logos/mercadolibre.svg",
    role: "Data Scientist, Visualization",
    period: "Sep 2020 - Mar 2021",
    bullets: [
      "Created dashboards and live visualizations used by 20+ teams across 5 business units.",
      "Automated ETL pipelines ensuring data reliability for business reporting.",
      "Engaged with different teams to enable a data driven culture and impact decision-making processes with clear metrics.",
    ],
    technologies: ["Python", "SQL", "Data Visualization", "ETL"],
    glow: {
      aura: "linear-gradient(135deg, rgba(250,204,21,0.50), rgba(234,179,8,0.36), rgba(45,50,119,0.34))",
      inner:
        "radial-gradient(circle at 15% 15%, rgba(250,204,21,0.13), transparent 55%), radial-gradient(circle at 85% 85%, rgba(45,50,119,0.08), transparent 55%)",
      hoverBorder: "group-hover:border-[#EAB308]/50 dark:group-hover:border-[#FACC15]/40",
      hoverShadow:
        "group-hover:shadow-[0_14px_38px_-10px_rgba(234,179,8,0.28)] dark:group-hover:shadow-[0_14px_40px_-10px_rgba(250,204,21,0.24)]",
    },
  },
  {
    company: "J.P. Morgan Chase",
    logo: "/logos/jp-morgan.svg",
    role: "Data Analytics Intern",
    period: "Mar 2019 - Mar 2020",
    bullets: [
      "Delivered insights that helped raise Net Promoter Score from 15 to 67.",
      "Created live dashboards to monitor customer sentiment and operational metrics.",
      "Improved data collection processes, enhancing reporting accuracy and timeliness.",
      "Added data visualization to company processes for better clarity and decision-making.",
    ],
    technologies: ["Data Analytics", "SQL", "Python"],
    glow: {
      aura: "linear-gradient(135deg, rgba(146,98,57,0.44), rgba(92,56,31,0.38), rgba(180,130,82,0.36))",
      inner:
        "radial-gradient(circle at 15% 15%, rgba(146,98,57,0.11), transparent 55%), radial-gradient(circle at 85% 85%, rgba(92,56,31,0.08), transparent 55%)",
      hoverBorder: "group-hover:border-[#926239]/45 dark:group-hover:border-[#B48252]/45",
      hoverShadow:
        "group-hover:shadow-[0_14px_38px_-10px_rgba(92,56,31,0.26)] dark:group-hover:shadow-[0_14px_40px_-10px_rgba(180,130,82,0.24)]",
    },
  },
  {
    company: "Ecolab",
    logo: "/logos/ecolab.svg.png",
    role: "Business Systems Analyst Intern",
    period: "Jun 2018 - Mar 2019",
    bullets: [
      "Supported business process automation and system integration projects.",
      "Analyzed requirements and documented workflows for enterprise applications.",
      "Performed automated changes on Accounting Systems for quality and efficiency improvements.",
    ],
    technologies: ["Business Analysis", "SQL", "Process Automation", "Blackline", "OnBase"],
    glow: {
      aura: "linear-gradient(135deg, rgba(0,107,182,0.44), rgba(2,132,199,0.34), rgba(3,105,161,0.40))",
      inner:
        "radial-gradient(circle at 15% 15%, rgba(0,107,182,0.11), transparent 55%), radial-gradient(circle at 85% 85%, rgba(2,132,199,0.08), transparent 55%)",
      hoverBorder: "group-hover:border-[#006BB6]/45 dark:group-hover:border-[#38BDF8]/40",
      hoverShadow:
        "group-hover:shadow-[0_14px_38px_-10px_rgba(0,107,182,0.26)] dark:group-hover:shadow-[0_14px_40px_-10px_rgba(0,107,182,0.32)]",
    },
  },
]

const companyLogos = [
  { name: "Google", src: "/logos/google.png" },
  { name: "Salesforce", src: "/logos/Salesforce.com_logo.svg.png" },
  { name: "MercadoLibre", src: "/logos/mercadolibre.svg" },
  { name: "JPMorgan Chase", src: "/logos/jp-morgan.svg" },
  { name: "DevRev", src: "/logos/devrevBig.png" },
  { name: "Ecolab", src: "/logos/ecolab.svg.png" },
  { name: "UADE", src: "/logos/UADE.svg.png" },
]

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

export function Experience() {
  return (
    <section className="py-32 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        >
          <div className="flex items-center gap-3 mb-6 text-muted-foreground">
            <Link
              href="https://github.com/MatPitt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Icons.github className="h-5 w-5" />
              <span className="text-sm font-medium">GitHub</span>
            </Link>
            <span className="text-muted-foreground/40">•</span>
            <Link
              href="https://www.linkedin.com/in/mateo-pitarch-575b78172/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Icons.linkedin className="h-5 w-5" />
              <span className="text-sm font-medium">LinkedIn</span>
            </Link>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Experience</h2>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
            Here is my professional experience journey across different roles and industries.
          </p>
        </motion.div>

        <div className="mb-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="relative">
            <div className="flex gap-12 animate-scroll">
              {/* First set of logos */}
              {companyLogos.map((logo, index) => (
                <div
                  key={`logo-1-${index}`}
                  className={`flex-shrink-0 ${logo.name === "DevRev" ? "w-56" : "w-48"} h-20 relative grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100`}
                >
                  <Image
                    src={logo.src || "/placeholder.svg"}
                    alt={`${logo.name} logo`}
                    fill
                    className={`object-contain ${logo.name === "DevRev" ? "scale-110" : ""}`}
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {companyLogos.map((logo, index) => (
                <div
                  key={`logo-2-${index}`}
                  className={`flex-shrink-0 ${logo.name === "DevRev" ? "w-56" : "w-48"} h-20 relative grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100`}
                >
                  <Image
                    src={logo.src || "/placeholder.svg"}
                    alt={`${logo.name} logo`}
                    fill
                    className={`object-contain ${logo.name === "DevRev" ? "scale-110" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.24), ease: SMOOTH_EASE }}
              className="group relative rounded-xl"
            >
              {/* Subtle company-branded outer glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[2px] rounded-[14px] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-65 dark:group-hover:opacity-55"
                style={{ background: exp.glow.aura }}
              />

              <Card
                className={`relative overflow-hidden p-8 transition-all duration-300 group-hover:-translate-y-0.5 border-border/80 ${exp.glow.hoverBorder} ${exp.glow.hoverShadow}`}
              >
                {/* Subtle inner ambient color wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: exp.glow.inner }}
                />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`relative ${exp.company === "DevRev" ? "w-16 h-16" : "w-12 h-12"} flex-shrink-0 rounded-lg overflow-hidden bg-background border border-border/80 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Image
                          src={exp.logo || "/placeholder.svg"}
                          alt={`${exp.company} logo`}
                          fill
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-semibold mb-1">{exp.role}</h3>
                        <p className="text-lg text-muted-foreground">{exp.company}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground md:text-right md:ml-4 whitespace-nowrap">{exp.period}</p>
                  </div>

                  <ul className="space-y-2 mb-4 text-muted-foreground leading-relaxed">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.subRoles && (
                    <div className="mb-4 pl-6 border-l-2 border-border/80 space-y-3">
                      {exp.subRoles.map((subRole, idx) => (
                        <div key={idx} className="text-sm">
                          <p className="font-medium text-foreground">{subRole.role}</p>
                          <p className="text-muted-foreground text-xs">{subRole.period}</p>
                        </div>
                      ))}
                      {exp.additionalBullets && (
                        <ul className="space-y-2 mt-3 text-muted-foreground">
                          {exp.additionalBullets.map((bullet: string, idx: number) => (
                            <li key={idx} className="flex gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="group relative mt-16 rounded-xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] rounded-[14px] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60 dark:group-hover:opacity-50"
            style={{
              background: "linear-gradient(135deg, rgba(0,82,155,0.42), rgba(37,99,235,0.32))",
            }}
          />
          <div className="relative overflow-hidden p-8 border border-border/80 rounded-xl bg-card/80 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#00529B]/45 dark:group-hover:border-[#3B82F6]/45 group-hover:shadow-[0_14px_36px_-10px_rgba(0,82,155,0.24)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: "radial-gradient(circle at 85% 50%, rgba(0,82,155,0.10), transparent 55%)",
              }}
            />
            <div className="relative z-10 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Education</h3>
                <p className="text-lg">Universidad Argentina de la Empresa (UADE)</p>
                <p className="text-muted-foreground">B.S. in Information Systems Engineering</p>
              </div>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-background border border-border/80 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logos/UADE.svg.png"
                  alt="UADE logo"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
