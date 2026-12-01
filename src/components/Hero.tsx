import { motion } from "framer-motion"
import { FiDownload, FiMail, FiArrowRight, FiGithub, FiLinkedin, FiCode, FiCloud, FiServer } from "react-icons/fi"
import heroImage from "../assets/hero.png"

const techBadges = [
  { label: "AWS", color: "from-orange-500 to-amber-400" },
  { label: "Docker", color: "from-blue-500 to-cyan-400" },
  { label: "React", color: "from-cyan-400 to-blue-500" },
  { label: "Node.js", color: "from-green-500 to-emerald-400" },
  { label: "Linux", color: "from-yellow-500 to-orange-400" },
  { label: "CI/CD", color: "from-violet-500 to-purple-400" },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/10 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-violet-500/8 blur-[80px] animate-pulse" style={{ animationDelay: "1s" }} />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 flex-wrap"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                <FiCloud className="w-3.5 h-3.5" />
                Hyderabad, India
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              Hi, I'm{" "}
              <span className="gradient-text">Rohith Ganthi</span>
            </motion.h1>

            {/* Role pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              {[
                { icon: FiCode, label: "Software Engineer" },
                { icon: FiServer, label: "Full Stack Developer" },
                { icon: FiCloud, label: "Cloud & DevOps Enthusiast" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold bg-card border border-border/60 text-foreground shadow-sm"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  {label}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              Passionate Software Engineer with experience in{" "}
              <span className="text-foreground font-semibold">Full Stack Development</span>,{" "}
              <span className="text-foreground font-semibold">Cloud Technologies</span>, and{" "}
              <span className="text-foreground font-semibold">Intelligent Automation</span>.
              Currently focused on AWS, Docker, Linux, CI/CD, and scalable cloud-native architectures.
            </motion.p>

            {/* Tech badge row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap gap-2"
            >
              {techBadges.map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-gradient-to-r ${badge.color} text-white shadow-sm`}
                >
                  {badge.label}
                </span>
              ))}
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-3"
            >
              <a
                href="https://github.com/Rohithganthi13"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-border/60 bg-card hover:bg-primary/10 hover:border-primary/40 text-foreground hover:text-primary transition-all duration-200"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/rohit-ganthi/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-border/60 bg-card hover:bg-primary/10 hover:border-primary/40 text-foreground hover:text-primary transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:rohith.ganthi@gmail.com"
                className="p-2.5 rounded-xl border border-border/60 bg-card hover:bg-primary/10 hover:border-primary/40 text-foreground hover:text-primary transition-all duration-200"
                aria-label="Email"
              >
                <FiMail className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#projects"
                id="hero-view-projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-all shadow-lg hover:shadow-primary/30 group"
              >
                View Projects
                <FiArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                id="hero-contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold border border-border bg-background hover:bg-muted text-foreground transition-all"
              >
                <FiMail className="mr-2 w-4 h-4" />
                Contact Me
              </a>
              <button
                id="hero-download-resume"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold border border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary transition-all gap-2"
              >
                <FiDownload className="w-4 h-4" />
                Download Resume
              </button>
            </motion.div>
          </div>

          {/* Visual Graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[480px]"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/20 to-violet-500/20 blur-2xl scale-110" />
              
              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden border border-border/40 shadow-2xl glow-blue bg-card">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent z-10 pointer-events-none" />
                <img
                  src={heroImage}
                  alt="Cloud Engineering and Software Development Visual"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Floating stat cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -left-4 top-8 bg-card border border-border/60 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm animate-float"
                style={{ animationDelay: "0s" }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/15 flex items-center justify-center">
                    <FiCloud className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground font-medium">Cloud Platform</p>
                    <p className="text-xs font-bold text-foreground">AWS Services</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="absolute -right-4 bottom-12 bg-card border border-border/60 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                    <FiCode className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground font-medium">Stack</p>
                    <p className="text-xs font-bold text-foreground">Full Stack</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute left-1/2 -translate-x-1/2 -bottom-4 bg-card border border-border/60 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <p className="text-[10px] font-mono text-muted-foreground">$ docker deploy --prod</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
