import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiBriefcase, FiCalendar, FiMapPin, FiChevronRight } from "react-icons/fi"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    role: "Software Engineer",
    company: "QMentis Technologies",
    location: "Hyderabad, India",
    period: "2023 – Present",
    type: "Full-time",
    phase: "Phase 2",
    phaseColor: "from-primary to-accent",
    description: "Building enterprise software solutions with focus on full stack development, cloud-native AWS systems, and intelligent automation.",
    responsibilities: [
      "Developed and maintained full-stack enterprise applications using React, TypeScript, and Node.js with modern architectural patterns.",
      "Designed and implemented cloud-native solutions on AWS including Lambda functions, API Gateway, S3, and RDS using AWS CDK for infrastructure.",
      "Built CI/CD pipelines using Jenkins and GitHub Actions, automating deployment workflows and reducing release cycles.",
      "Engineered scalable automation frameworks to improve software delivery quality and reduce manual testing overhead.",
      "Integrated OpenAI LLMs and RAG systems into enterprise products, enabling AI-powered document processing and knowledge retrieval.",
      "Containerized applications using Docker and managed Linux server configurations for development and staging environments.",
    ],
    skills: ["React", "TypeScript", "Node.js", "AWS", "Docker", "Linux", "Jenkins", "CI/CD", "PostgreSQL", "OpenAI API"],
  },
  {
    role: "Software Engineer Intern",
    company: "QMentis Technologies",
    location: "Hyderabad, India",
    period: "2022 – 2023",
    type: "Internship",
    phase: "Phase 1",
    phaseColor: "from-violet-500 to-indigo-500",
    description: "Started as a full-stack engineering intern, contributing to the QMentis enterprise platform from day one.",
    responsibilities: [
      "Built frontend features for the QMentis platform using React and TypeScript, creating responsive and accessible UI components.",
      "Developed backend REST APIs using Node.js and Express.js, integrating with PostgreSQL and MySQL databases.",
      "Participated in the full software development lifecycle including requirements analysis, design, implementation, and review.",
      "Collaborated with cross-functional teams to deliver enterprise product features on schedule.",
      "Wrote automation scripts to streamline repetitive workflows and improve team productivity.",
    ],
    skills: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Git"],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-card/20 border-y border-border/40 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-2/3 bg-gradient-to-b from-transparent via-primary/40 to-transparent rounded-full" />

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
            Career Journey
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Work{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My professional journey in software engineering, cloud development, and enterprise application building.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative text-left">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-accent/40 to-transparent hidden md:block" />

          {experiences.map((exp, idx) => (
            <div key={exp.role + idx} className="relative mb-10 md:pl-16">
              {/* Timeline dot */}
              <div className="absolute left-3.5 top-6 hidden md:flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg border-2 border-background" />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="border border-border/40 bg-card/60 backdrop-blur-sm shadow-md hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                  <CardContent className="p-6 md:p-8">
                    {/* Phase badge */}
                    <div className="mb-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold bg-gradient-to-r ${exp.phaseColor} text-white`}>
                        {exp.phase}
                      </span>
                    </div>

                    {/* Header info */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border/40 pb-4 mb-6">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2 group-hover:text-primary transition-colors duration-200">
                          <FiBriefcase className="w-5 h-5 text-primary flex-shrink-0" />
                          {exp.role}
                        </h3>
                        <p className="text-primary font-bold text-sm mt-1">{exp.company}</p>
                        <p className="text-muted-foreground text-sm mt-1">{exp.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs font-medium text-muted-foreground flex-shrink-0">
                        <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted border border-border/40">
                          <FiCalendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted border border-border/40">
                          <FiMapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary font-semibold">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities list */}
                    <ul className="space-y-3 mb-6 text-muted-foreground text-sm leading-relaxed">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <span className="text-primary mt-1 flex-shrink-0">
                            <FiChevronRight className="w-4 h-4" />
                          </span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                      {exp.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-[10px] font-semibold"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
