import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiMail, FiMapPin, FiLinkedin, FiGithub, FiCheckCircle, FiSend } from "react-icons/fi"

const contactLinks = [
  {
    icon: FiMapPin,
    label: "Location",
    value: "Hyderabad, India",
    href: null,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: FiMail,
    label: "Email",
    value: "rohithganthi@gmail.com",
    href: "mailto:rohithganthi@gmail.com",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/rohit-ganthi",
    href: "https://www.linkedin.com/in/rohit-ganthi/",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "github.com/Rohithganthi13",
    href: "https://github.com/Rohithganthi13",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setSubmitted(false), 6000)
    }, 1500)
  }

  return (
    <section id="contact" className="py-20 bg-card/20 border-t border-border/40 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-48 bg-primary/5 blur-3xl pointer-events-none" />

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
            Let's Connect
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Get In{" "}
            <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Open to Software Engineering, Cloud Engineering, and Full Stack Development opportunities. Let's talk!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto text-left">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-2">Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm actively looking for opportunities in Software Engineering, Cloud Engineering, and Full Stack Development. Feel free to reach out via email or my professional profiles.
              </p>

              <div className="space-y-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <div
                      key={link.label}
                      className="flex gap-4 items-center p-4 rounded-xl bg-card border border-border/40 hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
                    >
                      <div className={`p-2.5 rounded-lg ${link.bg} ${link.color} group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{link.label}</h4>
                        {link.href ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className={`text-sm font-semibold ${link.color} hover:opacity-80 transition-opacity`}
                          >
                            {link.value}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-foreground">{link.value}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Availability badge */}
              <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-bold text-emerald-400">Available for Opportunities</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 ml-4.5">
                  Open to full-time Software Engineer, Cloud Engineer, and Full Stack Developer roles.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border border-border/40 bg-card/60 backdrop-blur-sm shadow-xl">
                <CardContent className="p-6 sm:p-8">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center gap-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center">
                        <FiCheckCircle className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h4 className="text-xl font-bold text-foreground">Message Sent!</h4>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        Thank you for reaching out. I'll get back to you as soon as possible — usually within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="space-y-1.5">
                          <label htmlFor="contact-name" className="text-sm font-semibold text-foreground">
                            Name <span className="text-primary">*</span>
                          </label>
                          <input
                            type="text"
                            id="contact-name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your name"
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground text-sm transition-all outline-none"
                          />
                        </div>

                        {/* Email */}
                        <div className="space-y-1.5">
                          <label htmlFor="contact-email" className="text-sm font-semibold text-foreground">
                            Email <span className="text-primary">*</span>
                          </label>
                          <input
                            type="email"
                            id="contact-email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="your@email.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground text-sm transition-all outline-none"
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label htmlFor="contact-subject" className="text-sm font-semibold text-foreground">
                          Subject
                        </label>
                        <input
                          type="text"
                          id="contact-subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Job Opportunity / Project Discussion / etc."
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground text-sm transition-all outline-none"
                        />
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <label htmlFor="contact-message" className="text-sm font-semibold text-foreground">
                          Message <span className="text-primary">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell me about the opportunity or project..."
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary/30 text-foreground placeholder:text-muted-foreground text-sm transition-all outline-none resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        id="contact-submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold text-sm transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <FiSend className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
