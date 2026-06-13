import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiLayout, FiServer, FiCloud, FiActivity, FiDatabase, FiCpu } from "react-icons/fi"

interface Skill {
  name: string
  level: number
}

interface SkillCategory {
  id: string
  title: string
  icon: any
  color: string
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: FiCloud,
    color: "text-orange-400",
    skills: [
      { name: "AWS (Lambda, S3, RDS, API Gateway)", level: 85 },
      { name: "AWS CDK (Infrastructure as Code)", level: 80 },
      { name: "Docker & Containerization", level: 82 },
      { name: "Linux Administration", level: 82 },
      { name: "CI/CD Pipelines (Jenkins)", level: 85 },
      { name: "Git & GitHub", level: 90 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: FiLayout,
    color: "text-cyan-400",
    skills: [
      { name: "React", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript (ES2023+)", level: 92 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Redux", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: FiServer,
    color: "text-blue-400",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Authentication & Security", level: 80 },
      { name: "Database Design", level: 80 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: FiDatabase,
    color: "text-emerald-400",
    skills: [
      { name: "PostgreSQL", level: 82 },
      { name: "MySQL", level: 85 },
    ],
  },
  {
    id: "ai",
    title: "AI & Emerging Tech",
    icon: FiCpu,
    color: "text-violet-400",
    skills: [
      { name: "OpenAI APIs", level: 88 },
      { name: "AI SDK & Integrations", level: 85 },
      { name: "RAG Systems", level: 80 },
      { name: "Prompt Engineering", level: 83 },
      { name: "Tesseract OCR", level: 82 },
    ],
  },
  {
    id: "automation",
    title: "Automation & Testing",
    icon: FiActivity,
    color: "text-amber-400",
    skills: [
      { name: "Puppeteer", level: 92 },
      { name: "Playwright", level: 88 },
      { name: "Selenium", level: 82 },
      { name: "Jest / Vitest", level: 85 },
      { name: "React Testing Library", level: 82 },
    ],
  },
]

const categoryColors: Record<string, string> = {
  cloud: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
  frontend: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30",
  backend: "from-blue-500/20 to-indigo-500/20 border-blue-500/30",
  databases: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  ai: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
  automation: "from-amber-500/20 to-yellow-500/20 border-amber-500/30",
}

const barColors: Record<string, string> = {
  cloud: "from-orange-500 to-amber-400",
  frontend: "from-cyan-500 to-blue-400",
  backend: "from-blue-500 to-indigo-400",
  databases: "from-emerald-500 to-teal-400",
  ai: "from-violet-500 to-purple-400",
  automation: "from-amber-500 to-yellow-400",
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id)

  const activeCategoryData = skillCategories.find((cat) => cat.id === activeCategory)!

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-4">
            Technical Skills
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Skills &{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Cloud-first engineering skill set spanning cloud infrastructure, full-stack development, and intelligent automation.
          </p>
        </motion.div>

        {/* Categories Tab Selectors */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map((category) => {
            const Icon = category.icon
            const isActive = category.id === activeCategory
            return (
              <button
                key={category.id}
                id={`skill-tab-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${categoryColors[category.id]} border-transparent ${category.color} shadow-sm`
                    : "border-border/60 hover:border-primary/40 hover:text-primary bg-card text-muted-foreground"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? category.color : ""}`} />
                {category.title}
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 rounded-xl border border-current pointer-events-none opacity-40"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Skill Meters Grid */}
        <div className="max-w-4xl mx-auto">
          <Card className={`border bg-gradient-to-br ${categoryColors[activeCategory]} backdrop-blur-sm shadow-lg`}>
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <h3 className={`text-xl font-bold text-foreground text-left mb-6 flex items-center gap-2 border-b border-border/40 pb-3 ${activeCategoryData.color}`}>
                    <activeCategoryData.icon className="w-5 h-5" />
                    {activeCategoryData.title}
                    <span className="ml-auto text-xs font-normal text-muted-foreground">
                      {activeCategoryData.skills.length} skills
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {activeCategoryData.skills.map((skill, index) => (
                      <div key={skill.name} className="space-y-2 text-left">
                        <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-foreground">{skill.name}</span>
                          <span className={`${activeCategoryData.color} font-mono font-semibold text-xs`}>
                            {skill.level}%
                          </span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-2 w-full rounded-full bg-background/50 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.9, ease: "easeOut", delay: index * 0.07 }}
                            className={`h-full rounded-full bg-gradient-to-r ${barColors[activeCategory]}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
