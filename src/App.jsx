import { useEffect } from 'react'
import Navbar            from './components/Navbar'
import Footer            from './components/Footer'
import AnimatedBackground from './components/AnimatedBackground'
import Hero              from './sections/Hero'
import About             from './sections/About'
import Skills            from './sections/Skills'
import Projects          from './sections/Projects'
import Education         from './sections/Education'
import Achievements      from './sections/Achievements'
import Contact           from './sections/Contact'
import useScrollReveal   from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()

  useEffect(() => {
    const timer = setTimeout(() => window.dispatchEvent(new Event('scroll')), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#080B18' }}>
      {/* Global animated canvas background */}
      <AnimatedBackground />

      {/* Everything sits above the canvas */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
