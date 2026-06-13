import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiAward, FiCloud } from "react-icons/fi"
import { Badge } from "@/components/ui/badge"

const certifications = [
  {
    title: "AWS SimuLearn: Get Started with Generative AI",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    badge: "AWS · AI",
    badgeColor: "from-orange-500 to-amber-400",
    icon: "🤖",
  },
  {
    title: "AWS SimuLearn: Cloud Computing Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    badge: "AWS · Cloud",
    badgeColor: "from-orange-500 to-yellow-400",
    icon: "☁️",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    badge: "AWS",
    badgeColor: "from-orange-600 to-orange-400",
    icon: "🏗️",
  },
  {
    title: "AWS Solutions Architecture Job Simulation",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    badge: "AWS · Architecture",
    badgeColor: "from-amber-600 to-orange-500",
    icon: "📐",
  },
  {
    title: "Learning Amazon Web Services (AWS) for Developers",
    issuer: "LinkedIn Learning",
    date: "2023",
    badge: "AWS · Dev",
    badgeColor: "from-blue-600 to-blue-400",
    icon: "💻",
  },
  {
    title: "Web Development",
    issuer: "Professional Certification",
    date: "2022",
    badge: "Frontend",
    badgeColor: "from-cyan-500 to-blue-500",
    icon: "🌐",
  },
  {
    title: "Advanced Programming in C",
    issuer: "Professional Certification",
    date: "2021",
    badge: "Programming",
    badgeColor: "from-violet-600 to-purple-500",
    icon: "⚡",
  },
  {
    title: "Programming Essentials in C",
    issuer: "Cisco NetAcad",
    date: "2021",
    badge: "Programming",
    badgeColor: "from-indigo-600 to-violet-500",
    icon: "📝",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM / Cognitive Class",
    date: "2022",
    badge: "Database",
    badgeColor: "from-emerald-600 to-teal-500",
    icon: "🗄️",
  },
]

export default function Certifications() {
  const awsCerts = certifications.filter(c => c.issuer.includes("Amazon Web Services"))
  const otherCerts = certifications.filter(c => !c.issuer.includes("Amazon Web Services"))

  return (
    <section id="certifications" className="py-20 bg-card/20 border-y border-border/40">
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
            Credentials
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Certifications &{" "}
            <span className="gradient-text">Learning</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Continuous learning in cloud architecture, software development, and modern technologies.
          </p>
        </motion.div>

        {/* AWS Certs Feature Row */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <FiCloud className="w-5 h-5 text-orange-400" />
            <h3 className="text-lg font-bold text-foreground">AWS Cloud Certifications</h3>
            <div className="flex-1 h-px bg-border/40 ml-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {awsCerts.map((cert, idx) => (
              <motion.div
                key={cert.title + idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Card className="border border-border/40 bg-gradient-to-br from-orange-500/5 to-amber-500/5 hover:from-orange-500/10 hover:to-amber-500/10 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 group h-full">
                  <CardContent className="p-5 flex flex-col gap-3 h-full">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{cert.icon}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold bg-gradient-to-r ${cert.badgeColor} text-white`}>
                        {cert.badge}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-foreground group-hover:text-orange-400 transition-colors leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-[10px] text-muted-foreground mt-1">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <FiAward className="w-3 h-3 text-orange-400" />
                      {cert.date}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Certs */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <FiAward className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Additional Certifications</h3>
            <div className="flex-1 h-px bg-border/40 ml-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherCerts.map((cert, idx) => (
              <motion.div
                key={cert.title + idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Card className="border border-border/40 bg-card/60 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 group h-full">
                  <CardContent className="p-4 flex flex-col gap-2 h-full">
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{cert.icon}</span>
                      <Badge variant="outline" className="text-[9px]">{cert.badge}</Badge>
                    </div>
                    <h4 className="text-[10px] font-bold text-foreground group-hover:text-primary transition-colors leading-snug flex-1">
                      {cert.title}
                    </h4>
                    <p className="text-[9px] text-muted-foreground">{cert.date}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
