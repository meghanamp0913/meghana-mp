export default function SectionHeading({ eyebrow, title, highlight, description, center = false }) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
          style={{
            background: 'rgba(192,132,252,.12)',
            border: '1px solid rgba(121,85,217,.25)',
            color: '#7955D9',
          }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight" style={{ color: '#25233A' }}>
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`} style={{ color: '#4A4468' }}>
          {description}
        </p>
      )}
    </div>
  )
}
