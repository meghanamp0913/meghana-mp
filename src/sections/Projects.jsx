import { ExternalLink, MapPin, Zap, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

function GithubIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.27-.01-1.17-.01-2.12-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 2.89-.39c.98 0 1.97.13 2.89.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  )
}

const PROJECTS = [
  {
    id: 1,
    badge: '🛠 Prototype',
    title: 'Local Help Request Router',
    subtitle: 'AI-assisted service routing system',
    description: 'A system designed to help people identify the correct department or service for their problems. It analyzes user input, classifies the request, maps it to the appropriate service, and provides clear next-step guidance.',
    features: ['User problem input interface','Problem classification engine','Service & department mapping','Next-step guidance output'],
    tech: ['VS Code','GitHub','Gemini','ChatGPT'],
    techClasses: ['tag-cyan','tag','tag-violet','tag-pink'],
    icon: Zap,
    iconColor: '#0284C7', iconBg: '#F0F9FF',
    topBar: 'linear-gradient(90deg,#38BDF8,#818CF8,transparent)',
    cardBg: 'linear-gradient(135deg,rgba(240,249,255,.9),rgba(245,243,255,.7))',
    border: 'rgba(147,197,253,.4)',
    badgeBg: 'rgba(56,189,248,.12)', badgeBorder: 'rgba(56,189,248,.35)', badgeColor: '#0284C7',
    note: 'Prototype stage — built to explore AI-powered request routing concepts.',
    github: null, demo: null,
  },
  {
    id: 2,
    badge: '🏆 SIH 2026 Concept',
    title: 'National Digital Platform for Land Governance',
    subtitle: 'Smart India Hackathon 2026 · SIH26019 · Team: Byte Brain',
    description: 'A unified intelligence platform concept designed to integrate fragmented land records, GIS and spatial information, research data, and policy resources to support evidence-based land governance at the national level.',
    features: ['AI-powered search & RAG pipeline','Spatial and GIS analytics','Policy trend analysis','Policy scenario simulator','Role-Based Access Control (RBAC)','Unified research & policy hub'],
    tech: ['React','Python','FastAPI','PostgreSQL','PostGIS','Scikit-learn'],
    techClasses: ['tag-cyan','tag-violet','tag-green','tag','tag-cyan','tag-violet'],
    icon: MapPin,
    iconColor: '#7955D9', iconBg: '#F5F3FF',
    topBar: 'linear-gradient(90deg,#C084FC,#F472B6,transparent)',
    cardBg: 'linear-gradient(135deg,rgba(245,243,255,.9),rgba(255,240,247,.7))',
    border: 'rgba(192,132,252,.35)',
    badgeBg: 'rgba(192,132,252,.12)', badgeBorder: 'rgba(192,132,252,.4)', badgeColor: '#7955D9',
    note: 'Hackathon concept submission. Not all features listed are fully implemented.',
    github: null, demo: null,
  },
]

function ProjectCard({ project: p }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div
      className="rounded-2xl overflow-hidden shadow-pastel transition-all duration-300 hover:-translate-y-2 hover:shadow-pastel-lg flex flex-col"
      style={{ background: p.cardBg, border: `1px solid ${p.border}`, backdropFilter: 'blur(14px)' }}
    >
      {/* Top color bar */}
      <div className="h-1.5 w-full" style={{ background: p.topBar }} />

      <div className="p-6 flex flex-col gap-4 flex-1">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: p.iconBg, border: `1px solid ${p.border}` }}>
            <p.icon size={22} style={{ color: p.iconColor }} />
          </div>
          <div>
            <span
              className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-1"
              style={{ background: p.badgeBg, border: `1px solid ${p.badgeBorder}`, color: p.badgeColor }}
            >
              {p.badge}
            </span>
            <h3 className="font-heading font-bold text-base leading-tight" style={{ color: '#25233A' }}>{p.title}</h3>
          </div>
        </div>

        <p className="text-xs font-medium" style={{ color: '#7C7898' }}>{p.subtitle}</p>
        <p className="text-sm leading-relaxed" style={{ color: '#4A4468' }}>{p.description}</p>

        {/* Features toggle */}
        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs font-medium transition-colors focus:outline-none"
            style={{ color: p.iconColor }}
          >
            {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            {expanded ? 'Hide' : 'Show'} key features
          </button>
          {expanded && (
            <ul className="mt-3 space-y-1.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm" style={{ color: '#4A4468' }}>
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.iconColor }} />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {p.tech.map((t, i) => (
            <span key={t} className={`tag ${p.techClasses[i] || ''} text-xs`}>{t}</span>
          ))}
        </div>

        {/* Note */}
        <p className="text-xs italic border-t pt-3" style={{ color: '#7C7898', borderColor: `${p.border}` }}>{p.note}</p>

        {(p.github || p.demo) && (
          <div className="flex gap-3 pt-1">
            {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline flex items-center gap-2 text-xs px-3 py-2 rounded-lg"><GithubIcon /> GitHub</a>}
            {p.demo   && <a href={p.demo}   target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-xs text-white px-3 py-2 rounded-lg"><ExternalLink size={13} /> Live Demo</a>}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(255,232,240,1) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(240,233,255,1) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="reveal">
          <SectionHeading
            eyebrow="Projects"
            title="Things I've"
            highlight="Built"
            description="Real problems, real thinking — projects built to explore, learn, and solve."
          />
        </div>
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {PROJECTS.map((p, i) => (
            <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
        <p className="reveal text-center text-xs mt-10" style={{ color: '#7C7898' }}>
          No fabricated demo links or GitHub repositories are included. Links will be added when available.
        </p>
      </div>
    </section>
  )
}
