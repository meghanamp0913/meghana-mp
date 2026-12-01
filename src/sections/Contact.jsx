import { useState } from 'react'
import { Mail, Send, CheckCircle, AlertCircle, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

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

const CONTACT_LINKS = [
  { icon: Mail,        label: 'Email',    value: 'meghanamp0913@gmail.com',       href: 'mailto:meghanamp0913@gmail.com',        iconColor: '#7955D9', bg: 'rgba(245,243,255,.8)', border: 'rgba(192,132,252,.3)' },
  { icon: GithubIcon,  label: 'GitHub',   value: 'github.com/meghanamp0913',      href: 'https://github.com/meghanamp0913',      iconColor: '#25233A', bg: 'rgba(248,250,252,.8)', border: 'rgba(73,52,119,.2)' },
  { icon: LinkedinIcon,label: 'LinkedIn', value: 'linkedin.com/in/meghanamp0913', href: 'https://linkedin.com/in/meghanamp0913', iconColor: '#2563EB', bg: 'rgba(239,246,255,.8)', border: 'rgba(147,197,253,.35)' },
  { icon: Phone,       label: 'Phone',    value: '+91 9036103934',                href: 'tel:+919036103934',                     iconColor: '#047857', bg: 'rgba(240,253,244,.8)', border: 'rgba(110,231,183,.35)' },
]

function validate(form) {
  const e = {}
  if (!form.name.trim())    e.name    = 'Name is required.'
  if (!form.email.trim())   e.email   = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
  if (!form.message.trim()) e.message = 'Message is required.'
  else if (form.message.trim().length < 15) e.message = 'At least 15 characters required.'
  return e
}

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: null }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    const subject = encodeURIComponent(`Portfolio Contact: ${form.name}`)
    const body    = encodeURIComponent(`Hi Meghana,\n\nMy name is ${form.name}.\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:meghanamp0913@gmail.com?subject=${subject}&body=${body}`
    setStatus('mailto')
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = (hasError) => ({
    width: '100%',
    background: 'rgba(255,253,248,.8)',
    border: `1.5px solid ${hasError ? '#F87171' : 'rgba(192,132,252,.3)'}`,
    borderRadius: '12px',
    padding: '.75rem 1rem',
    fontSize: '.875rem',
    color: '#25233A',
    outline: 'none',
    backdropFilter: 'blur(8px)',
    transition: 'border-color .2s, box-shadow .2s',
    fontFamily: 'Inter, sans-serif',
  })

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Lavender-to-pink gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(135deg,rgba(240,233,255,.4) 0%,rgba(255,232,240,.35) 50%,rgba(255,240,227,.3) 100%)' }}
      />
      <div className="absolute inset-0 dot-bg pointer-events-none opacity-40" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-56 pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(ellipse, rgba(192,132,252,.18) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="reveal text-center">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect &"
            highlight="Collaborate"
            description="I'm always excited to connect with developers, explore new technologies, and collaborate on innovative ideas."
            center
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="lg:col-span-2 reveal-left space-y-4">
            <h3 className="font-heading font-semibold mb-5" style={{ color: '#25233A' }}>Get In Touch 👋</h3>
            {CONTACT_LINKS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 rounded-xl p-4 shadow-pastel transition-all duration-300 hover:-translate-y-1 hover:shadow-pastel-lg block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                style={{ background: c.bg, border: `1px solid ${c.border}`, backdropFilter: 'blur(12px)' }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255,253,248,.9)', border: `1px solid ${c.border}` }}
                >
                  <c.icon size={18} style={{ color: c.iconColor }} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs" style={{ color: '#7C7898' }}>{c.label}</p>
                  <p className="text-sm font-medium truncate" style={{ color: c.iconColor }}>{c.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3 reveal-right">
            <div
              className="rounded-2xl p-6 sm:p-8 shadow-pastel-lg"
              style={{
                background: 'rgba(255,253,248,.82)',
                border: '1px solid rgba(192,132,252,.25)',
                backdropFilter: 'blur(16px)',
              }}
            >
              {/* Notice */}
              <div
                className="flex items-start gap-2 rounded-xl p-3 mb-6"
                style={{ background: 'rgba(255,247,237,.8)', border: '1px solid rgba(251,146,60,.3)' }}
              >
                <AlertCircle size={15} style={{ color: '#EA580C' }} className="shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed" style={{ color: '#92400E' }}>
                  No backend email service is configured. Submitting opens your mail client pre-filled.
                  Or email directly at{' '}
                  <a href="mailto:meghanamp0913@gmail.com" style={{ color: '#7955D9' }} className="underline">
                    meghanamp0913@gmail.com
                  </a>.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1.5" style={{ color: '#4A4468' }}>
                    Your Name <span style={{ color: '#F87171' }}>*</span>
                  </label>
                  <input
                    id="name" name="name" type="text"
                    value={form.name} onChange={handleChange}
                    placeholder="e.g. Alex Johnson"
                    style={inputStyle(!!errors.name)}
                    onFocus={e => { e.target.style.borderColor='#C084FC'; e.target.style.boxShadow='0 0 0 3px rgba(192,132,252,.12)' }}
                    onBlur={e  => { e.target.style.borderColor=errors.name?'#F87171':'rgba(192,132,252,.3)'; e.target.style.boxShadow='none' }}
                  />
                  {errors.name && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1.5" style={{ color: '#4A4468' }}>
                    Your Email <span style={{ color: '#F87171' }}>*</span>
                  </label>
                  <input
                    id="email" name="email" type="email"
                    value={form.email} onChange={handleChange}
                    placeholder="you@example.com"
                    style={inputStyle(!!errors.email)}
                    onFocus={e => { e.target.style.borderColor='#C084FC'; e.target.style.boxShadow='0 0 0 3px rgba(192,132,252,.12)' }}
                    onBlur={e  => { e.target.style.borderColor=errors.email?'#F87171':'rgba(192,132,252,.3)'; e.target.style.boxShadow='none' }}
                  />
                  {errors.email && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5" style={{ color: '#4A4468' }}>
                    Message <span style={{ color: '#F87171' }}>*</span>
                  </label>
                  <textarea
                    id="message" name="message" rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Hi Meghana, I'd love to connect about..."
                    style={{ ...inputStyle(!!errors.message), resize: 'none' }}
                    onFocus={e => { e.target.style.borderColor='#C084FC'; e.target.style.boxShadow='0 0 0 3px rgba(192,132,252,.12)' }}
                    onBlur={e  => { e.target.style.borderColor=errors.message?'#F87171':'rgba(192,132,252,.3)'; e.target.style.boxShadow='none' }}
                  />
                  {errors.message && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.message}</p>}
                </div>

                {/* Success banner */}
                {status === 'mailto' && (
                  <div
                    className="flex items-center gap-2 rounded-xl px-4 py-3"
                    style={{ background: 'rgba(240,253,244,.9)', border: '1px solid rgba(110,231,183,.4)' }}
                  >
                    <CheckCircle size={16} style={{ color: '#047857' }} className="shrink-0" />
                    <p className="text-sm" style={{ color: '#065F46' }}>
                      Your mail client should open with the message pre-filled. If not, email{' '}
                      <a href="mailto:meghanamp0913@gmail.com" style={{ color: '#7955D9' }} className="underline">
                        meghanamp0913@gmail.com
                      </a>.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full btn-primary text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-sm"
                >
                  <Send size={16} /> Send Message ✨
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
