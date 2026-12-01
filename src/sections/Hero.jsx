import { Mail, ArrowRight, Download, ChevronDown } from 'lucide-react'
import useTypingEffect from '../hooks/useTypingEffect'

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.27-.01-1.17-.01-2.12-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 2.89-.39c.98 0 1.97.13 2.89.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  )
}
function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
    </svg>
  )
}

const ROLES = [
  'Computer Science Student',
  'Aspiring Software Developer',
  'AI & Innovation Enthusiast',
  'Hackathon Participant',
]

const SOCIALS = [
  { icon: GithubIcon,   href: 'https://github.com/meghanamp0913',      label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/meghanamp0913', label: 'LinkedIn' },
  { icon: Mail,         href: 'mailto:meghanamp0913@gmail.com',        label: 'Email' },
]

const FLOAT_BADGES = [
  { label: '🎓 CSE Student',    bg: 'rgba(192,132,252,.15)', border: 'rgba(192,132,252,.4)', color: '#7955D9' },
  { label: '⭐ CGPA 9.04',      bg: 'rgba(251,146,60,.12)',  border: 'rgba(251,146,60,.4)',  color: '#C2410C' },
  { label: '🏆 SIH 2026',       bg: 'rgba(56,189,248,.12)',  border: 'rgba(56,189,248,.4)',  color: '#0284C7' },
  { label: '💡 Problem Solver', bg: 'rgba(236,72,153,.1)',   border: 'rgba(236,72,153,.35)', color: '#BE185D' },
]

export default function Hero() {
  const { displayed, isTyping } = useTypingEffect(ROLES)

  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Hero radial glow */}
      <div
        className="absolute inset-0 pointer-events-none animate-glow-pulse"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(192,132,252,.18) 0%, rgba(236,72,153,.08) 50%, transparent 75%)',
        }}
      />
      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-bg pointer-events-none opacity-60" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 py-32 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── Left ── */}
          <div className="space-y-6 animate-fade-in-up">

            {/* Hello badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: 'rgba(240,233,255,.8)',
                border: '1px solid rgba(121,85,217,.25)',
                color: '#7955D9',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              👋 Hello, I'm Meghana
            </div>

            {/* Name */}
            <h1 className="font-heading font-bold leading-tight">
              <span className="block text-5xl sm:text-6xl xl:text-7xl tracking-tight" style={{ color: '#25233A' }}>
                MEGHANA
              </span>
              <span className="block text-5xl sm:text-6xl xl:text-7xl gradient-text tracking-tight">
                MP
              </span>
            </h1>

            {/* Headline */}
            <h2 className="font-heading text-xl sm:text-2xl xl:text-3xl font-semibold leading-snug max-w-xl" style={{ color: '#25233A' }}>
              Building Ideas Into{' '}
              <span className="gradient-text-violet" style={{ background: 'linear-gradient(135deg,#7955D9,#EC4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Digital Experiences.
              </span>
            </h2>

            {/* Typing */}
            <div className="flex items-center gap-2 h-8">
              <span className="text-sm font-medium" style={{ color: '#7C7898' }}>I am a</span>
              <span className="font-semibold text-sm sm:text-base font-heading" style={{ color: '#7955D9' }} aria-live="polite">
                {displayed}
                <span
                  className="inline-block w-0.5 h-5 ml-0.5 align-middle rounded-full"
                  style={{ background: '#7955D9', opacity: isTyping ? 1 : 0, transition: 'opacity .1s' }}
                />
              </span>
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed max-w-lg" style={{ color: '#4A4468' }}>
              I'm a Computer Science Engineering student passionate about software development,
              AI‑powered solutions, and solving real-world problems through innovation.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={scrollToProjects}
                className="btn-primary text-white font-semibold px-5 py-3 rounded-xl flex items-center gap-2 text-sm"
              >
                Explore My Projects <ArrowRight size={16} />
              </button>
              <a
                href="/resume.pdf"
                download
                className="btn-outline font-semibold px-5 py-3 rounded-xl flex items-center gap-2 text-sm"
                aria-label="Download Resume"
              >
                <Download size={16} /> Download Resume
              </a>
              <button onClick={scrollToContact} className="btn-ghost font-semibold px-5 py-3 rounded-xl text-sm">
                Contact Me
              </button>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-1">
              <span className="text-xs uppercase tracking-widest font-medium" style={{ color: '#7C7898' }}>Find me on</span>
              <div className="h-px flex-1 max-w-[36px]" style={{ background: 'rgba(121,85,217,.2)' }} />
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  style={{
                    background: 'rgba(240,233,255,.7)',
                    border: '1px solid rgba(121,85,217,.2)',
                    color: '#7955D9',
                    backdropFilter: 'blur(8px)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(121,85,217,.15)'; e.currentTarget.style.borderColor='rgba(121,85,217,.45)' }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(240,233,255,.7)'; e.currentTarget.style.borderColor='rgba(121,85,217,.2)' }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: photo ── */}
          <div className="relative flex items-center justify-center animate-slide-right">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">

              {/* Soft glow behind everything */}
              <div
                className="absolute inset-0 rounded-full animate-glow-pulse"
                style={{ background: 'radial-gradient(circle, rgba(192,132,252,.3) 0%, rgba(236,72,153,.12) 50%, transparent 75%)' }}
              />

              {/* Outer spinning dashed ring */}
              <div
                className="animate-spin-slow absolute inset-0 rounded-full"
                style={{
                  border: '1.5px dashed rgba(192,132,252,.5)',
                  animationDuration: '28s',
                  boxShadow: '0 0 20px rgba(192,132,252,.12)',
                }}
              />
              {/* Inner spinning dashed ring */}
              <div
                className="animate-spin-slow-r absolute inset-5 rounded-full"
                style={{ border: '1.5px dashed rgba(236,72,153,.35)', animationDuration: '20s' }}
              />

              {/* Profile photo */}
              <div
                className="absolute inset-8 rounded-full overflow-hidden"
                style={{
                  border: '3px solid rgba(192,132,252,.5)',
                  boxShadow: '0 0 30px rgba(192,132,252,.35), 0 0 70px rgba(192,132,252,.15), 0 8px 32px rgba(121,85,217,.2)',
                }}
              >
                {/* Gradient ring behind photo */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'linear-gradient(135deg,#F0E9FF,#FFE8F0)', zIndex: 0 }}
                />
                <img
                  src="/meghana.jpeg"
                  alt="Meghana MP"
                  className="absolute inset-0 w-full h-full object-cover object-top rounded-full"
                  style={{ zIndex: 1 }}
                  onError={(e) => {
                    /* Fallback gradient if photo not found */
                    e.target.style.display = 'none'
                  }}
                />
              </div>

              {/* Orbiting dot */}
              <div className="animate-spin-slow absolute inset-0" style={{ animationDuration: '8s' }}>
                <div
                  className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                  style={{ background: '#C084FC', boxShadow: '0 0 10px #C084FC, 0 0 20px rgba(192,132,252,.5)' }}
                />
              </div>
              <div className="animate-spin-slow-r absolute inset-0" style={{ animationDuration: '12s' }}>
                <div
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
                  style={{ background: '#F472B6', boxShadow: '0 0 8px #F472B6' }}
                />
              </div>
            </div>

            {/* Floating badges */}
            {FLOAT_BADGES.map((b, i) => {
              const positions = ['top-0 -left-10 sm:-left-14','top-0 -right-10 sm:-right-14','bottom-10 -left-10 sm:-left-14','bottom-10 -right-10 sm:-right-14']
              return (
                <div
                  key={b.label}
                  className="absolute animate-float"
                  style={{ animationDelay:`${i*1.4}s`, ...({ [positions[i].includes('top') ? 'top' : 'bottom']: 0 }) }}
                  aria-hidden="true"
                >
                  <div
                    className={`${positions[i]} absolute px-3 py-2 rounded-xl whitespace-nowrap font-heading text-xs font-semibold shadow-pastel`}
                    style={{
                      background: b.bg,
                      border: `1px solid ${b.border}`,
                      color: b.color,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {b.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-80 transition-opacity">
          <span className="text-xs uppercase tracking-widest font-medium" style={{ color: '#7C7898' }}>Scroll</span>
          <ChevronDown size={18} className="animate-bounce" style={{ color: '#7955D9' }} />
        </div>
      </div>
    </section>
  )
}
