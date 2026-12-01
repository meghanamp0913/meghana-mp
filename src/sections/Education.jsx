import { GraduationCap, BookOpen, Award, Calendar } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg,rgba(231,244,255,.3) 0%,rgba(240,233,255,.25) 100%)' }}
      />
      <div className="absolute inset-0 dot-bg pointer-events-none opacity-30" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(ellipse, rgba(192,132,252,.15) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="reveal">
          <SectionHeading
            eyebrow="Education"
            title="Academic"
            highlight="Background"
            description="Building a strong foundation in Computer Science and Engineering."
          />
        </div>

        <div className="max-w-3xl mx-auto reveal">
          <div
            className="rounded-2xl overflow-hidden shadow-pastel-lg"
            style={{
              background: 'linear-gradient(135deg,rgba(255,253,248,.92),rgba(240,233,255,.7))',
              border: '1px solid rgba(192,132,252,.3)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Top gradient bar */}
            <div className="h-1.5 w-full" style={{ background: 'linear-gradient(90deg,#7955D9,#C084FC,#F472B6,#38BDF8)' }} />

            <div className="p-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 glow-violet"
                  style={{ background: 'linear-gradient(135deg,#F5F3FF,#EDE9FE)', border: '1px solid rgba(192,132,252,.35)' }}
                >
                  <GraduationCap size={28} style={{ color: '#7955D9' }} />
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="tag text-xs">B.E. — CSE</span>
                      <span className="tag tag-cyan text-xs">2025 – 2029</span>
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{ background: 'rgba(16,185,129,.1)', border: '1px solid rgba(16,185,129,.3)', color: '#047857' }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Active
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl leading-tight" style={{ color: '#25233A' }}>
                      PES Institute of Technology and Management
                    </h3>
                    <p className="font-medium text-sm mt-0.5" style={{ color: '#7955D9' }}>PESITM, Shivamogga</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { icon: BookOpen, label: 'Degree', value: 'Bachelor of Engineering', sub: 'Computer Science & Engineering', iconColor: '#7955D9', bg: 'rgba(245,243,255,.8)' },
                      { icon: Award,    label: 'Current CGPA', value: null, cgpa: '9.04', iconColor: '#EA580C', bg: 'rgba(255,247,237,.8)' },
                      { icon: Calendar, label: 'Duration', value: '2025 – 2029 (Expected)', sub: null, iconColor: '#0284C7', bg: 'rgba(240,249,255,.8)' },
                      { icon: GraduationCap, label: 'Affiliated University', value: 'Visvesvaraya Technological University', sub: 'VTU, Belagavi', iconColor: '#BE185D', bg: 'rgba(255,240,247,.8)' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl px-4 py-3 flex items-center gap-3"
                        style={{ background: item.bg, border: '1px solid rgba(121,85,217,.1)' }}
                      >
                        <item.icon size={16} style={{ color: item.iconColor }} className="shrink-0" />
                        <div>
                          <p className="text-xs" style={{ color: '#7C7898' }}>{item.label}</p>
                          {item.cgpa ? (
                            <div className="flex items-baseline gap-0.5">
                              <span className="text-2xl font-heading font-bold leading-none" style={{ color: '#EA580C' }}>{item.cgpa}</span>
                              <span className="text-sm" style={{ color: '#7C7898' }}>/10</span>
                            </div>
                          ) : (
                            <>
                              <p className="text-sm font-medium" style={{ color: '#25233A' }}>{item.value}</p>
                              {item.sub && <p className="text-xs" style={{ color: '#7C7898' }}>{item.sub}</p>}
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
