import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

function GithubIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.27-.01-1.17-.01-2.12-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 2.89-.39c.98 0 1.97.13 2.89.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Education',    href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const [open,    setOpen]    = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,  setActive]  = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-4 px-4 pointer-events-none">
      {/* Floating pill navbar */}
      <div
        className={`pointer-events-auto w-full max-w-5xl rounded-2xl transition-all duration-400 ${
          scrolled
            ? 'shadow-pastel-lg'
            : 'shadow-pastel'
        }`}
        style={{
          background: 'rgba(255,253,248,0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(121,85,217,0.18)',
        }}
      >
        <div className="flex items-center justify-between px-5 py-3">
          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Go to home"
          >
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
              style={{ background: 'linear-gradient(135deg,#7955D9,#C084FC)' }}
            >
              <Code2 size={15} className="text-white" />
            </span>
            <span className="font-heading font-bold text-base tracking-tight">
              <span className="gradient-text">Meghana</span>
              <span style={{ color: '#7C7898' }}>.dev</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  active === l.href
                    ? 'text-violet-600 bg-violet-100/70 font-semibold'
                    : 'text-slate-500 hover:text-violet-600 hover:bg-violet-50/80'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-2">
            <a
              href="mailto:meghanamp0913@gmail.com"
              className="hidden md:inline-flex items-center gap-2 btn-primary text-white text-sm font-semibold px-4 py-2 rounded-xl"
            >
              Hire Me ✨
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-xl transition-colors focus:outline-none"
              style={{ color: '#7955D9', background: open ? 'rgba(121,85,217,.1)' : 'transparent' }}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-screen' : 'max-h-0'}`}>
          <nav
            className="flex flex-col gap-1 px-5 pb-4 pt-2 border-t"
            style={{ borderColor: 'rgba(121,85,217,.12)' }}
            role="navigation"
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all focus:outline-none ${
                  active === l.href
                    ? 'text-violet-600 bg-violet-100/70 font-semibold'
                    : 'text-slate-500 hover:text-violet-600 hover:bg-violet-50'
                }`}
              >
                {l.label}
              </button>
            ))}
            <a
              href="mailto:meghanamp0913@gmail.com"
              className="mt-2 btn-primary text-white text-sm font-semibold px-4 py-3 rounded-xl text-center"
            >
              Hire Me ✨
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
