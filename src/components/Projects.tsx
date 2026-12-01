import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FiGithub, FiExternalLink, FiCloud, FiCode, FiCpu, FiLayout } from "react-icons/fi"

interface Project {
  id: number
  title: string
  description: string
  categories: string[]
  technologies: string[]
  github: string
  demo: string
  icon: any
  iconColor: string
  renderVisual: () => React.ReactNode
}

export default function Projects() {
  const [filter, setFilter] = useState("All")

  const categories = ["All", "Full Stack", "Cloud & AWS", "AI & ML", "Automation"]

  const projects: Project[] = [
    {
      id: 1,
      title: "Enterprise Full Stack Platform",
      description: "Developed frontend and backend modules for the QMentis enterprise platform using React, TypeScript, APIs, and PostgreSQL database integrations — powering business-critical workflows.",
      categories: ["Full Stack"],
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Express.js"],
      github: "https://github.com/Rohithganthi13",
      demo: "#",
      icon: FiLayout,
      iconColor: "text-cyan-400",
      renderVisual: () => (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col p-4 font-sans text-xs border-b border-border/40 relative overflow-hidden">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 mb-3 border-b border-slate-700 pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <div className="ml-2 bg-slate-700 rounded px-2 py-0.5 text-[9px] text-slate-400 flex-1">qmentis.app/dashboard</div>
          </div>
          {/* Mock UI elements */}
          <div className="grid grid-cols-3 gap-2 mb-2">
            {["Users", "Revenue", "Tasks"].map((label, i) => (
              <div key={i} className="bg-slate-800 rounded p-1.5 border border-slate-700">
                <div className="text-[8px] text-slate-500 mb-0.5">{label}</div>
                <div className="text-[11px] font-bold text-cyan-400">
                  {i === 0 ? "1.2k" : i === 1 ? "$48k" : "234"}
                </div>
              </div>
            ))}
          </div>
          <div className="flex-1 bg-slate-800 rounded p-2 border border-slate-700">
            <div className="text-[9px] text-slate-500 mb-1">API Response (200 OK)</div>
            <div className="text-[9px] text-emerald-400 font-mono">{"{ status: 'success', data: [...] }"}</div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "AWS Document Processing System",
      description: "Built a cloud-native document processing pipeline using AWS services where files are uploaded to S3, processed by Lambda workers, and metadata stored in RDS — deployed via AWS CDK.",
      categories: ["Cloud & AWS"],
      technologies: ["AWS Lambda", "S3", "API Gateway", "RDS", "AWS CDK", "Node.js"],
      github: "https://github.com/Rohithganthi13",
      demo: "#",
      icon: FiCloud,
      iconColor: "text-orange-400",
      renderVisual: () => (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 font-sans border-b border-border/40">
          <div className="w-full space-y-3">
            {/* Architecture flow */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-indigo-400 flex flex-col items-center gap-1">
                <span className="text-lg">☁️</span>
                <span className="text-[9px] font-bold">S3 Upload</span>
              </div>
              <div className="text-slate-500 text-[10px] animate-pulse">→</div>
              <div className="flex-1 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400 flex flex-col items-center gap-1">
                <span className="text-lg">λ</span>
                <span className="text-[9px] font-bold">Lambda</span>
              </div>
              <div className="text-slate-500 text-[10px] animate-pulse">→</div>
              <div className="flex-1 p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 flex flex-col items-center gap-1">
                <span className="text-lg">🛢️</span>
                <span className="text-[9px] font-bold">RDS</span>
              </div>
            </div>
            <div className="bg-slate-800 rounded p-2 border border-slate-700">
              <div className="text-[9px] text-slate-500 font-mono">$ cdk deploy AwsDocStack</div>
              <div className="text-[9px] text-emerald-400 font-mono">✔ Stack deployed successfully</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "AI-Powered Enterprise Application",
      description: "Integrated modern AI capabilities including LLMs, RAG systems, and intelligent document workflows into enterprise products using OpenAI APIs and the AI SDK.",
      categories: ["AI & ML", "Full Stack"],
      technologies: ["OpenAI API", "AI SDK", "RAG", "React", "Node.js", "TypeScript"],
      github: "https://github.com/Rohithganthi13",
      demo: "#",
      icon: FiCpu,
      iconColor: "text-violet-400",
      renderVisual: () => (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col p-4 font-sans text-xs border-b border-border/40">
          <div className="space-y-2">
            <div className="flex gap-2 items-start">
              <span className="p-1 rounded bg-violet-500/20 text-violet-400 text-[9px] font-bold mt-0.5 flex-shrink-0">User</span>
              <div className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-[10px] text-slate-300">"Summarize the quarterly report"</div>
            </div>
            <div className="flex gap-2 items-start">
              <span className="p-1 rounded bg-cyan-500/20 text-cyan-400 text-[9px] font-bold mt-0.5 flex-shrink-0">RAG</span>
              <div className="text-[9px] text-slate-500 font-mono mt-1">Searching embeddings...</div>
            </div>
            <div className="flex gap-2 items-start">
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-bold mt-0.5 flex-shrink-0">AI</span>
              <div className="bg-slate-800 border border-emerald-700/30 rounded px-2 py-1 text-[10px] text-emerald-300">Q4 revenue grew 23% with...</div>
            </div>
          </div>
          <div className="mt-auto bg-slate-800 rounded p-1.5 border border-slate-700 text-center">
            <span className="text-[9px] text-violet-400 font-mono">GPT-4o · RAG · Vector DB</span>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "OCR Processing Platform",
      description: "Built a full-stack media processing platform that extracts and processes text from images, audio, and video files using Tesseract OCR integrated with a React and Node.js backend.",
      categories: ["Full Stack", "AI & ML"],
      technologies: ["Tesseract OCR", "React", "Node.js", "Express.js", "TypeScript"],
      github: "https://github.com/Rohithganthi13",
      demo: "#",
      icon: FiCode,
      iconColor: "text-blue-400",
      renderVisual: () => (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col p-4 items-center justify-center border-b border-border/40 relative overflow-hidden">
          <div className="w-[180px] h-[90px] border border-slate-700 bg-slate-950 rounded-lg flex flex-col justify-center items-center relative p-3">
            <div
              className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-lg"
              style={{ animation: "scan 2s ease-in-out infinite", top: "50%" }}
            />
            <span className="font-sans text-slate-300 text-[10px] font-semibold">INVOICE #2024-089</span>
            <span className="font-mono text-[8px] text-slate-500 mt-1">Amount: $4,250.00</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[9px] text-cyan-400 font-mono">[ OCR Processing... 94% ]</span>
          </div>
          <style>{`
            @keyframes scan { 0%,100% { top: 10%; } 50% { top: 80%; } }
          `}</style>
        </div>
      ),
    },
    {
      id: 5,
      title: "Web Automation Framework",
      description: "Designed and built scalable enterprise automation solutions using Puppeteer and TypeScript, with automated reporting, retry logic, and CI/CD pipeline integration.",
      categories: ["Automation"],
      technologies: ["Puppeteer", "TypeScript", "Node.js", "Jest", "Jenkins", "CI/CD"],
      github: "https://github.com/Rohithganthi13",
      demo: "#",
      icon: FiCode,
      iconColor: "text-amber-400",
      renderVisual: () => (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col p-4 font-mono text-xs text-slate-300 justify-between border-b border-border/40">
          <div className="text-left space-y-1">
            <p className="text-amber-400">$ npm run test:e2e</p>
            <p className="text-slate-500">Launching Puppeteer browser...</p>
            <p className="text-emerald-400">✓ Login flow (342ms)</p>
            <p className="text-emerald-400">✓ Dashboard navigation (215ms)</p>
            <p className="text-emerald-400">✓ Form validation (180ms)</p>
            <p className="text-emerald-400">✓ API integration (120ms)</p>
          </div>
          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400 border-t border-slate-800 pt-2 mt-2">
            <span>4 passed, 4 total</span>
            <span className="bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded text-[10px]">PASS ✓</span>
          </div>
        </div>
      ),
    },
  ]

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="py-20 bg-background">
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
            Featured Work
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of key engineering projects spanning cloud platforms, full-stack applications, and AI integrations.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`project-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 relative ${
                filter === cat
                  ? "border-primary bg-primary/10 text-primary shadow-sm"
                  : "border-border/60 hover:border-primary/40 hover:text-primary bg-card text-muted-foreground"
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div
                  layoutId="activeProjectTab"
                  className="absolute inset-0 rounded-xl border border-primary pointer-events-none"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex"
              >
                <Card className="border border-border/40 bg-card/40 backdrop-blur-sm shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col w-full overflow-hidden group">
                  {/* Visual Header */}
                  <div className="h-44 w-full relative overflow-hidden bg-slate-950 border-b border-border/40">
                    {project.renderVisual()}
                    {/* Icon overlay */}
                    <div className="absolute top-3 right-3 p-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border/40">
                      <project.icon className={`w-4 h-4 ${project.iconColor}`} />
                    </div>
                  </div>

                  <CardHeader className="p-5 flex-grow-0 pb-2">
                    <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      {project.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-5 pt-0 flex-grow text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardContent>

                  <CardFooter className="p-5 pt-0 flex flex-col gap-4">
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 w-full">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-[10px] px-2 py-0.5 font-medium">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-4 w-full border-t border-border/40 pt-3 mt-1">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors duration-200"
                        aria-label={`GitHub for ${project.title}`}
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors duration-200"
                        aria-label={`Demo for ${project.title}`}
                      >
                        <FiExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
