import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiBookOpen, FiCalendar, FiAward, FiMapPin } from "react-icons/fi"

export default function Education() {
  return (
    <section id="education" className="py-20 bg-card/20 border-y border-border/40">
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
            Academic Background
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Engineering foundation that drives my passion for technology and problem-solving.
          </p>
        </motion.div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border border-border/40 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 md:p-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border/40 pb-6 mb-6">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                      <FiBookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        Bachelor of Technology (B.Tech)
                      </h3>
                      <p className="text-primary font-bold text-sm mt-1">
                        Electrical and Electronics Engineering
                      </p>
                      <div className="flex items-center gap-1.5 mt-2 text-muted-foreground text-sm">
                        <FiMapPin className="w-3.5 h-3.5" />
                        Malla Reddy Institute of Technology and Management
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted border border-border/40 text-xs font-semibold text-muted-foreground w-fit flex-shrink-0">
                    <FiCalendar className="w-3.5 h-3.5" />
                    Graduated 2022
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-5 text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <p>
                    Engineering background that provided a strong analytical and problem-solving foundation. 
                    Core studies in mathematics, physics, and systems thinking formed the basis of my approach to software engineering challenges.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { icon: "⚡", title: "Systems Engineering", desc: "Circuit design, signal processing, control systems" },
                      { icon: "📊", title: "Mathematics & Analytics", desc: "Applied math, statistics, algorithm thinking" },
                      { icon: "💻", title: "Programming Foundations", desc: "C, data structures, computational thinking" },
                      { icon: "🔬", title: "Project Work", desc: "Technical projects, team collaboration, research" },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-background/50 border border-border/40">
                        <span className="text-lg">{item.icon}</span>
                        <div>
                          <p className="text-xs font-bold text-foreground">{item.title}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2.5 items-start mt-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <span className="text-primary mt-0.5 flex-shrink-0">
                      <FiAward className="w-4 h-4" />
                    </span>
                    <span className="text-sm">
                      <strong className="text-foreground">Self-driven transition to Software Engineering:</strong> Complemented my engineering degree with extensive self-learning in web development, cloud computing, and modern software practices — bridging engineering principles with software craftsmanship.
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
