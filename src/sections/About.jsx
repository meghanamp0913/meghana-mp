import { GraduationCap, Lightbulb, Trophy, Code2, MapPin, Calendar } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const HIGHLIGHTS = [
  { icon: Trophy,        value: '9.04',  unit: '/10',      label: 'CGPA',               iconBg: '#FFF7ED', iconColor: '#EA580C', border: 'rgba(251,146,60,.3)',  bg: 'linear-gradient(135deg,rgba(255,237,213,.8),rgba(254,249,195,.5))' },
  { icon: GraduationCap, value: 'B.E.',  unit: ' CSE',     label: 'Current Degree',     iconBg: '#EFF6FF', iconColor: '#2563EB', border: 'rgba(147,197,253,.4)', bg: 'linear-gradient(135deg,rgba(239,246,255,.8),rgba(224,242,254,.5))' },
  { icon: Code2,         value: '2',     unit: ' Projects', label: 'Built & Explored',  iconBg: '#F5F3FF', iconColor: '#7955D9', border: 'rgba(192,132,252,.35)',bg: 'linear-gradient(135deg,rgba(245,243,255,.8),rgba(237,233,254,.5))' },
  { icon: Lightbulb,     value: '2',     unit: ' Events',   label: 'Hackathons',        iconBg: '#FFF0F7', iconColor: '#BE185D', border: 'rgba(249,168,212,.4)', bg: 'linear-gradient(135deg,rgba(255,240,247,.8),rgba(252,231,243,.5))' },
]

const TIMELINE = [
  { year: '2025', title: 'Started B.E. CSE',           desc: 'Joined PESITM, Shivamogga under VTU.' },
  { year: '2026', title: 'SIH 2026 — Team Byte Brain',  desc: 'Worked on a national land governance platform concept.' },
  { year: '2026', title: 'ASTRIX Buildverse',           desc: 'Participated in a 2-day innovation challenge at PESITM.' },
  { year: '2029', title: 'Expected Graduation',         desc: 'B.E. Computer Science and Engineering.' },
]

const INFO_CARDS = [
  { icon: GraduationCap, label: 'Institution', value: 'PESITM, Shivamogga', iconColor: '#2563EB', bg: 'rgba(239,246,255,.8)' },
  { icon: MapPin,        label: 'Location',    value: 'Shivamogga, Karnataka', iconColor: '#BE185D', bg: 'rgba(255,240,247,.8)' },
  { icon: Calendar,      label: 'Graduation',  value: 'Expected June 2029',  iconColor: '#0284C7', bg: 'rgba(240,249,255,.8)' },
  { icon: Trophy,        label: 'University',  value: 'VTU, Belagavi',       iconColor: '#EA580C', bg: 'rgba(255,247,237,.8)' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Soft lavender bg accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(240,233,255,1) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(255,232,240,1) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-5">
        <div className="reveal">
          <SectionHeading
            eyebrow="About Me"
            title="Who I"
            highlight="Am"
            description="A curious mind building real-world solutions through code, creativity, and continuous learning."
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="reveal-left space-y-5">
            <div
              className="rounded-2xl p-6 space-y-5 shadow-pastel"
              style={{ background: 'rgba(255,253,248,.75)', border: '1px solid rgba(121,85,217,.14)', backdropFilter: 'blur(14px)' }}
            >
              <p className="leading-relaxed text-base" style={{ color: '#4A4468' }}>
                Hi, I'm <span className="font-semibold" style={{ color: '#25233A' }}>Meghana MP</span>, a Computer Science Engineering
                student at <span className="font-medium" style={{ color: '#7955D9' }}>PES Institute of Technology and Management,
                Shivamogga</span>. I enjoy exploring technology, building software ideas, participating in hackathons,
                and learning how AI and modern development tools can solve real-world challenges.
              </p>
              <p className="leading-relaxed text-base" style={{ color: '#4A4468' }}>
                My journey is driven by <span className="font-medium" style={{ color: '#7955D9' }}>curiosity, creativity,
                continuous learning</span>, and a passion for transforming ideas into meaningful solutions. I'm
                currently strengthening my programming, problem-solving, and software development skills while
                exploring innovative technologies.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {INFO_CARDS.map((c) => (
                  <div
                    key={c.label}
                    className="flex items-center gap-3 rounded-xl px-4 py-3"
                    style={{ background: c.bg, border: '1px solid rgba(121,85,217,.1)' }}
                  >
                    <c.icon size={18} style={{ color: c.iconColor }} className="shrink-0" />
                    <div>
                      <p className="text-xs" style={{ color: '#7C7898' }}>{c.label}</p>
                      <p className="text-sm font-medium" style={{ color: '#25233A' }}>{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="reveal-right space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl p-5 shadow-pastel transition-all duration-300 hover:-translate-y-1"
                  style={{ background: h.bg, border: `1px solid ${h.border}`, backdropFilter: 'blur(10px)' }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: h.iconBg }}>
                    <h.icon size={18} style={{ color: h.iconColor }} />
                  </div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-heading text-2xl font-bold" style={{ color: h.iconColor }}>{h.value}</span>
                    <span className="text-sm" style={{ color: '#7C7898' }}>{h.unit}</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: '#4A4468' }}>{h.label}</p>
                </div>
              ))}
            </div>

            {/* Journey timeline */}
            <div
              className="rounded-2xl p-5 shadow-pastel"
              style={{ background: 'rgba(240,233,255,.5)', border: '1px solid rgba(192,132,252,.25)', backdropFilter: 'blur(12px)' }}
            >
              <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-widest" style={{ color: '#493477' }}>
                My Journey ✨
              </h3>
              <ol className="relative space-y-4 pl-5" aria-label="Student journey timeline">
                <div
                  className="absolute left-0 top-1 bottom-1 w-px"
                  style={{ background: 'linear-gradient(180deg,#C084FC,#F472B6,transparent)' }}
                />
                {TIMELINE.map((t, i) => (
                  <li key={i} className="relative pl-4">
                    <div
                      className="absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full ring-2"
                      style={{ background: '#C084FC', ringColor: 'rgba(192,132,252,.3)' }}
                    />
                    <span className="tag text-xs mb-1">{t.year}</span>
                    <p className="font-medium text-sm" style={{ color: '#25233A' }}>{t.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#7C7898' }}>{t.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
