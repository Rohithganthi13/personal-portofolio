import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import CloudJourney from "./components/CloudJourney"
import Certifications from "./components/Certifications"
import Education from "./components/Education"
import Achievements from "./components/Achievements"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <CloudJourney />
        <Certifications />
        <Education />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
