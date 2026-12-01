import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiCloud } from "react-icons/fi"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-card/40 border-t border-border/40 py-12 text-muted-foreground text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-border/40">
          {/* Branding */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-black">R</span>
              <p className="font-bold text-foreground text-base">Rohith Ganthi</p>
            </div>
            <p className="text-xs text-muted-foreground">Software Engineer · AWS Cloud · Full Stack Developer</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Rohithganthi13"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border/60 hover:bg-muted hover:border-primary/30 text-foreground transition-all duration-200 text-xs font-medium"
              aria-label="GitHub Profile"
            >
              <FiGithub className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-ganthi/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border/60 hover:bg-muted hover:border-primary/30 text-foreground transition-all duration-200 text-xs font-medium"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="mailto:rohithganthi@gmail.com"
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border/60 hover:bg-muted hover:border-primary/30 text-foreground transition-all duration-200 text-xs font-medium"
              aria-label="Send Email"
            >
              <FiMail className="w-4 h-4" />
              Email
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:bg-muted hover:border-primary/30 text-foreground text-xs font-semibold transition-all duration-200 shadow-sm group"
            aria-label="Scroll to Top"
          >
            Back to Top
            <FiArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Rohith Ganthi. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <FiCloud className="w-3.5 h-3.5 text-primary" />
            <span>Software Engineer · AWS Cloud Enthusiast · Hyderabad, India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
