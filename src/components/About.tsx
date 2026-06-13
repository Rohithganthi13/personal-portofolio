import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiCode, FiCloud, FiTrendingUp, FiLayers } from "react-icons/fi"

const stats = [
  { label: "Cloud & DevOps Projects", value: "10+", icon: FiCloud },
  { label: "Full Stack Applications", value: "8+", icon: FiCode },
  { label: "AI Integrations Built", value: "4+", icon: FiLayers },
  { label: "Enterprise Solutions", value: "5+", icon: FiTrendingUp },
]

const highlights = [
  { emoji: "☁️", text: "AWS Cloud Architecture" },
  { emoji: "🐳", text: "Docker & Containerization" },
  { emoji: "🔄", text: "CI/CD Pipeline Design" },
  { emoji: "⚛️", text: "React & Full Stack Dev" },
  { emoji: "🐧", text: "Linux Administration" },
  { emoji: "🤖", text: "AI & LLM Integrations" },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-card/20 border-y border-border/40 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/3 to-transparent pointer-events-none" />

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
            About Me
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Software Engineer Building{" "}
            <span className="gradient-text">Cloud-Native Systems</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Passionate about engineering scalable software, cloud infrastructure, and full-stack products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Detailed Narrative */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-foreground">
                From Full Stack Development to Cloud Engineering
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I am a Software Engineer with experience in Full Stack Development, Cloud Technologies, and Intelligent Automation. My journey started with developing frontend and backend applications for enterprise platforms, working extensively with React, TypeScript, Node.js, APIs, and databases.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I expanded into automation engineering, building scalable automation solutions and improving software quality through intelligent frameworks. Alongside software development, I have been actively building deep expertise in AWS Cloud, Docker, Linux, and DevOps practices.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to become a highly skilled <strong className="text-foreground">Cloud and DevOps Engineer</strong> capable of designing scalable, secure, and reliable cloud-native systems — while continuing to grow as a Full Stack developer.
              </p>
            </motion.div>

            {/* Highlight tags */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {highlights.map((h, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-card border border-border/60 text-foreground hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                >
                  <span>{h.emoji}</span>
                  {h.text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="border border-border/60 bg-background/60 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-primary/30 hover:scale-[1.02] transition-all duration-300 group">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary mb-3 group-hover:bg-primary/20 transition-colors duration-200">
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight gradient-text">
                        {stat.value}
                      </span>
                      <span className="mt-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider leading-snug text-center">
                        {stat.label}
                      </span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
