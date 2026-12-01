import { Trophy, Cpu, Star, Users } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const ACHIEVEMENTS = [
  {
    icon: Cpu,
    iconColor: '#2563EB', iconBg: '#EFF6FF',
    cardBg: 'linear-gradient(135deg,rgba(239,246,255,.9),rgba(224,242,254,.7))',
    border: 'rgba(147,197,253,.4)',
    badge: '🚀 SIH 2026', badgeBg: 'rgba(56,189,248,.12)', badgeBorder: 'rgba(56,189,248,.35)', badgeColor: '#0284C7',
    title: 'Smart India Hackathon 2026',
    org: 'Government of India Initiative',
    description: 'Participated in SIH 2026 with Team Byte Brain under problem statement SIH26019 — Smart Automation (Software). Proposed a National Digital Platform for Evidence-Based Land Governance.',
    tags: ['Team Byte Brain','SIH26019','Smart Automation'],
    tagClasses: ['tag-violet','tag','tag-cyan'],
  },
  {
    icon: Star,
    iconColor: '#BE185D', iconBg: '#FFF0F7',
    cardBg: 'linear-gradient(135deg,rgba(255,240,247,.9),rgba(252,231,243,.7))',
    border: 'rgba(249,168,212,.4)',
    badge: '✨ Innovation', badgeBg: 'rgba(236,72,153,.1)', badgeBorder: 'rgba(236,72,153,.35)', badgeColor: '#BE185D',
    title: 'ASTRIX 2026 — The Buildverse, Season 1',
    org: 'PESITM, Shivamogga',
    description: 'Received certificate of participation in a two-day innovation challenge hosted at PESITM, Shivamogga, focused on creative problem-solving and technology-driven solutions.',
    tags: ['Innovation','2-Day Event','PESITM'],
    tagClasses: ['tag-pink','tag-cyan','tag-violet'],
  },
  {
    icon: Trophy,
    iconColor: '#EA580C', iconBg: '#FFF7ED',
    cardBg: 'linear-gradient(135deg,rgba(255,247,237,.9),rgba(254,249,195,.7))',
    border: 'rgba(251,146,60,.35)',
    badge: '🏅 Academic', badgeBg: 'rgba(251,146,60,.1)', badgeBorder: 'rgba(251,146,60,.35)', badgeColor: '#EA580C',
    title: 'CGPA 9.04 / 10',
    org: 'PES Institute of Technology and Management',
    description: 'Maintained a strong academic record with a CGPA of 9.04/10 in Computer Science Engineering under Visvesvaraya Technological University, reflecting consistent dedication and performance.',
    tags: ['9.04 CGPA','VTU','B.E. CSE'],
    tagClasses: ['tag-peach','tag','tag-cyan'],
  },
  {
    icon: Users,
    iconColor: '#7955D9', iconBg: '#F5F3FF',
    cardBg: 'linear-gradient(135deg,rgba(245,243,255,.9),rgba(237,233,254,.7))',
    border: 'rgba(192,132,252,.35)',
    badge: '🤝 Teamwork', badgeBg: 'rgba(192,132,252,.12)', badgeBorder: 'rgba(192,132,252,.4)', badgeColor: '#7955D9',
    title: 'Team Byte Brain',
    org: 'Smart India Hackathon 2026',
    description: 'Collaborated as part of Team Byte Brain in SIH 2026, contributing to ideation, research, and development of a technology solution addressing national land governance challenges.',
    tags: ['Collaboration','Problem Solving','SIH 2026'],
    tagClasses: ['tag-violet','tag-cyan','tag'],
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg,rgba(255,240,227,.3) 0%,rgba(255,232,240,.25) 100%)' }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(255,240,227,1) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(255,232,240,1) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="reveal">
          <SectionHeading
            eyebrow="Achievements"
            title="Milestones &"
            highlight="Highlights"
            description="Hackathons, challenges, and academic wins that mark my journey."
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((a, i) => (
            <div
              key={a.title}
              className="reveal rounded-2xl p-6 flex flex-col gap-4 shadow-pastel transition-all duration-300 hover:-translate-y-2 hover:shadow-pastel-lg"
              style={{ background: a.cardBg, border: `1px solid ${a.border}`, backdropFilter: 'blur(14px)', transitionDelay: `${i * 90}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: a.iconBg, border: `1px solid ${a.border}` }}>
                  <a.icon size={22} style={{ color: a.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-2"
                    style={{ background: a.badgeBg, border: `1px solid ${a.badgeBorder}`, color: a.badgeColor }}
                  >
                    {a.badge}
                  </span>
                  <h3 className="font-heading font-bold text-base leading-snug" style={{ color: '#25233A' }}>{a.title}</h3>
                  <p className="text-xs mt-0.5" style={{ color: '#7C7898' }}>{a.org}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: '#4A4468' }}>{a.description}</p>

              <div className="flex flex-wrap gap-2">
                {a.tags.map((t, j) => (
                  <span key={t} className={`tag ${a.tagClasses[j] || ''} text-xs`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
