import { Code2, Cpu, Wrench, Bot, Layers } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const CATEGORIES = [
  {
    icon: Code2,
    title: 'Programming Languages',
    iconColor: '#2563EB', iconBg: '#EFF6FF',
    cardBg: 'linear-gradient(135deg,rgba(239,246,255,.85),rgba(224,242,254,.6))',
    border: 'rgba(147,197,253,.4)',
    tagClass: 'tag-cyan',
    skills: ['C', 'Python'],
  },
  {
    icon: Cpu,
    title: 'CS Fundamentals',
    iconColor: '#7955D9', iconBg: '#F5F3FF',
    cardBg: 'linear-gradient(135deg,rgba(245,243,255,.85),rgba(237,233,254,.6))',
    border: 'rgba(192,132,252,.35)',
    tagClass: 'tag-violet',
    skills: ['Problem Solving', 'Data Structures & Algorithms (Foundational)', 'OOP (Foundational)'],
  },
  {
    icon: Wrench,
    title: 'Developer Tools',
    iconColor: '#0284C7', iconBg: '#F0F9FF',
    cardBg: 'linear-gradient(135deg,rgba(240,249,255,.85),rgba(224,242,254,.6))',
    border: 'rgba(125,211,252,.4)',
    tagClass: 'tag-cyan',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    icon: Bot,
    title: 'AI Tools',
    iconColor: '#BE185D', iconBg: '#FFF0F7',
    cardBg: 'linear-gradient(135deg,rgba(255,240,247,.85),rgba(252,231,243,.6))',
    border: 'rgba(249,168,212,.4)',
    tagClass: 'tag-pink',
    skills: ['Gemini', 'ChatGPT'],
  },
  {
    icon: Layers,
    title: 'Technologies & Concepts',
    iconColor: '#047857', iconBg: '#F0FDF4',
    cardBg: 'linear-gradient(135deg,rgba(240,253,244,.85),rgba(209,250,229,.6))',
    border: 'rgba(110,231,183,.4)',
    tagClass: 'tag-green',
    skills: ['React', 'FastAPI', 'PostgreSQL', 'PostGIS', 'GIS & Spatial Analytics', 'Role-Based Access Control'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Section bg tint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg,rgba(240,233,255,.25) 0%,rgba(255,240,227,.2) 100%)' }}
      />
      <div className="absolute inset-0 dot-bg pointer-events-none opacity-40" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="reveal text-center">
          <SectionHeading
            eyebrow="Technical Skills"
            title="What I"
            highlight="Work With"
            description="A growing toolkit of languages, tools, and concepts — built through coursework, projects, and hands-on exploration."
            center
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className="reveal rounded-2xl p-6 shadow-pastel transition-all duration-300 hover:-translate-y-2 hover:shadow-pastel-lg"
              style={{
                background: cat.cardBg,
                border: `1px solid ${cat.border}`,
                backdropFilter: 'blur(12px)',
                transitionDelay: `${i * 70}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: cat.iconBg, border: `1px solid ${cat.border}` }}
                >
                  <cat.icon size={20} style={{ color: cat.iconColor }} />
                </div>
                <h3 className="font-heading font-semibold text-sm" style={{ color: '#25233A' }}>{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className={`tag ${cat.tagClass}`}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="reveal text-center text-xs mt-10" style={{ color: '#7C7898' }}>
          Skills reflect my current learning stage — no fabricated proficiency percentages.
        </p>
      </div>
    </section>
  )
}
