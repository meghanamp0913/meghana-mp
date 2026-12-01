import { Mail, Heart, ArrowUp } from 'lucide-react'

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.27-.01-1.17-.01-2.12-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 2.89-.39c.98 0 1.97.13 2.89.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  )
}
function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
    </svg>
  )
}

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      className="relative py-10 overflow-hidden"
      style={{ background: 'rgba(240,233,255,.5)', borderTop: '1px solid rgba(192,132,252,.2)' }}
    >
      <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Left */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="font-heading font-bold" style={{ color: '#25233A' }}>Meghana MP</span>
          <span className="hidden sm:block" style={{ color: '#C084FC' }}>•</span>
          <span className="text-sm flex items-center gap-1" style={{ color: '#7C7898' }}>
            Built with <Heart size={12} className="fill-pink-400 mx-0.5" style={{ color: '#F472B6' }} /> using React & Tailwind CSS
          </span>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-3">
          {[
            { icon: GithubIcon,   href: 'https://github.com/meghanamp0913',      label: 'GitHub' },
            { icon: LinkedinIcon, href: 'https://linkedin.com/in/meghanamp0913', label: 'LinkedIn' },
            { icon: Mail,         href: 'mailto:meghanamp0913@gmail.com',        label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              style={{ background: 'rgba(255,253,248,.8)', border: '1px solid rgba(192,132,252,.3)', color: '#7955D9' }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(192,132,252,.15)'; e.currentTarget.style.borderColor='rgba(121,85,217,.5)' }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,253,248,.8)'; e.currentTarget.style.borderColor='rgba(192,132,252,.3)' }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        {/* Scroll top */}
        <button
          onClick={scrollTop}
          aria-label="Scroll to top"
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          style={{ background: 'linear-gradient(135deg,#7955D9,#C084FC)', color: 'white', boxShadow: '0 4px 14px rgba(121,85,217,.35)' }}
        >
          <ArrowUp size={16} />
        </button>
      </div>

      <p className="text-center text-xs mt-5" style={{ color: '#7C7898' }}>
        © {new Date().getFullYear()} Meghana MP. All rights reserved. ✨
      </p>
    </footer>
  )
}
