import { motion } from "framer-motion"
import { FiCloud, FiServer, FiCode, FiGitBranch, FiDatabase, FiShield } from "react-icons/fi"

const cloudSkills = [
  { name: "AWS Lambda", desc: "Serverless compute functions", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
  { name: "API Gateway", desc: "RESTful API management", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { name: "S3", desc: "Object storage & static hosting", color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
  { name: "RDS", desc: "Managed relational databases", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { name: "AWS CDK", desc: "Infrastructure as Code (TypeScript)", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { name: "Docker", desc: "Container packaging & runtime", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
  { name: "Linux", desc: "Server administration & bash", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { name: "CI/CD", desc: "Jenkins, GitHub Actions pipelines", color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
  { name: "Cloud Architecture", desc: "Scalable & resilient systems design", color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
]

const learningPath = [
  {
    phase: "Foundation",
    status: "completed",
    icon: FiCode,
    items: ["AWS Fundamentals", "Cloud Computing Concepts", "Linux Basics", "Networking Essentials"],
  },
  {
    phase: "Development",
    status: "completed",
    icon: FiServer,
    items: ["AWS Lambda & Serverless", "API Gateway & S3", "RDS & Database Services", "AWS CDK (IaC)"],
  },
  {
    phase: "DevOps",
    status: "in-progress",
    icon: FiGitBranch,
    items: ["CI/CD Pipeline Design", "Docker Containerization", "Jenkins Automation", "GitHub Actions Workflows"],
  },
  {
    phase: "Advanced Cloud",
    status: "learning",
    icon: FiCloud,
    items: ["AWS Solutions Architecture", "Kubernetes Orchestration", "Cloud Security", "Multi-region Design"],
  },
]

const statusConfig = {
  completed: { label: "Completed", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
  "in-progress": { label: "In Progress", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  learning: { label: "Actively Learning", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
}

export default function CloudJourney() {
  return (
    <section id="cloud" className="py-20 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/3 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/3 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-4">
            <FiCloud className="w-3.5 h-3.5" />
            Cloud Journey
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            My{" "}
            <span className="gradient-text">Cloud Journey</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Actively building expertise in cloud architecture, cloud-native development, and DevOps practices through certifications, hands-on projects, and continuous learning.
          </p>
        </motion.div>

        {/* Cloud Skills Grid */}
        <div className="mb-16">
          <h3 className="text-center text-lg font-bold text-foreground mb-8">Cloud & DevOps Technologies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3 max-w-5xl mx-auto">
            {cloudSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`p-3 rounded-xl border ${skill.bg} flex flex-col items-center gap-1.5 text-center hover:scale-105 transition-transform duration-200 cursor-default`}
              >
                <FiShield className={`w-5 h-5 ${skill.color}`} />
                <p className={`text-[11px] font-bold ${skill.color}`}>{skill.name}</p>
                <p className="text-[9px] text-muted-foreground leading-tight hidden lg:block">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Learning Roadmap */}
        <div>
          <h3 className="text-center text-lg font-bold text-foreground mb-8">Cloud Learning Roadmap</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {learningPath.map((phase, idx) => {
              const Icon = phase.icon
              const status = statusConfig[phase.status as keyof typeof statusConfig]
              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Connector line */}
                  {idx < learningPath.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-5 h-px bg-gradient-to-r from-border to-transparent z-10 -translate-y-1/2" />
                  )}

                  <div className="p-5 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold border ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-3">{phase.phase}</h4>
                    <ul className="space-y-1.5">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            phase.status === "completed" ? "bg-emerald-400" :
                            phase.status === "in-progress" ? "bg-amber-400" : "bg-blue-400"
                          }`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* AWS Certifications Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-orange-500/10 border border-orange-500/20 max-w-3xl mx-auto text-center"
        >
          <FiCloud className="w-8 h-8 text-orange-400 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-foreground mb-2">AWS Cloud Certified</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Validated cloud skills through multiple AWS certifications and hands-on project experience.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Cloud Practitioner Essentials", "Solutions Architecture", "Generative AI", "Cloud Computing Essentials"].map(cert => (
              <span key={cert} className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold">
                ✓ {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
