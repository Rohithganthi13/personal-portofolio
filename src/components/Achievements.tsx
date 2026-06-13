import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiTrendingUp, FiCpu, FiCloud, FiLayers, FiCode, FiGitBranch } from "react-icons/fi"

const achievements = [
  {
    title: "Enterprise Full Stack Applications",
    description: "Designed and built enterprise-grade frontend and backend applications using React, TypeScript, Node.js, and PostgreSQL — powering business-critical workflows for real users.",
    icon: FiCode,
    metric: "Production Ready",
    color: "from-cyan-500/10 to-blue-500/10 border-cyan-500/30",
    iconColor: "text-cyan-400",
    bgIcon: "bg-cyan-500/10",
  },
  {
    title: "Cloud-Native AWS Solutions",
    description: "Designed serverless cloud architectures using Lambda, S3, API Gateway, and RDS via AWS CDK — enabling scalable, event-driven document processing pipelines.",
    icon: FiCloud,
    metric: "99.9% Uptime",
    color: "from-orange-500/10 to-amber-500/10 border-orange-500/30",
    iconColor: "text-orange-400",
    bgIcon: "bg-orange-500/10",
  },
  {
    title: "CI/CD Pipeline Implementation",
    description: "Implemented automated CI/CD workflows using Jenkins and GitHub Actions, reducing release cycle time and enabling consistent, reliable deployments across environments.",
    icon: FiGitBranch,
    metric: "Automated Deploys",
    color: "from-violet-500/10 to-purple-500/10 border-violet-500/30",
    iconColor: "text-violet-400",
    bgIcon: "bg-violet-500/10",
  },
  {
    title: "Scalable Automation Frameworks",
    description: "Architected enterprise automation frameworks using Puppeteer/Playwright and TypeScript, dramatically improving software delivery confidence and reducing manual overhead.",
    icon: FiLayers,
    metric: "10x Coverage",
    color: "from-amber-500/10 to-yellow-500/10 border-amber-500/30",
    iconColor: "text-amber-400",
    bgIcon: "bg-amber-500/10",
  },
  {
    title: "AI Enterprise Integrations",
    description: "Integrated OpenAI LLMs, RAG systems, and AI-powered workflows into enterprise products — enabling intelligent document summarization and knowledge retrieval at scale.",
    icon: FiCpu,
    metric: "AI-Powered",
    color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
    bgIcon: "bg-emerald-500/10",
  },
  {
    title: "Full Stack Development Growth",
    description: "Contributed to enterprise software platforms from frontend React UI to backend APIs and database design — building end-to-end engineering capabilities across the stack.",
    icon: FiTrendingUp,
    metric: "End-to-End",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-500/30",
    iconColor: "text-blue-400",
    bgIcon: "bg-blue-500/10",
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-48 bg-primary/5 blur-3xl pointer-events-none" />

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
            Key Wins
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Engineering{" "}
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Milestones across software engineering, cloud infrastructure, and enterprise application delivery.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto text-left">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.title + idx}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex"
            >
              <Card className={`border bg-gradient-to-br ${ach.color} backdrop-blur-sm shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 w-full group`}>
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="flex gap-4 items-start">
                    <div className={`p-3 rounded-xl ${ach.bgIcon} ${ach.iconColor} flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                      <ach.icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-foreground leading-snug">
                        {ach.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                  <span className={`font-mono text-[10px] font-bold ${ach.iconColor} px-2.5 py-1 rounded-full border ${ach.color.includes('border') ? '' : 'border-current/20'} self-end bg-background/30`}>
                    {ach.metric}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
