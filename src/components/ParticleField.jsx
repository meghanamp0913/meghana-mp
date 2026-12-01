import { useMemo } from 'react'

function rand(min, max) { return Math.random() * (max - min) + min }

export default function ParticleField({ count = 28 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id:       i,
      left:     `${rand(0, 100)}%`,
      size:     rand(1.5, 3.5),
      duration: rand(14, 32),
      delay:    rand(0, 20),
      opacity:  rand(0.2, 0.6),
      color:    ['#3b82f6', '#8b5cf6', '#22d3ee', '#ec4899'][Math.floor(rand(0, 4))],
    }))
  }, [count])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle absolute rounded-full"
          style={{
            left:            p.left,
            bottom:          '-10px',
            width:           `${p.size}px`,
            height:          `${p.size}px`,
            backgroundColor: p.color,
            opacity:         p.opacity,
            animationDuration:  `${p.duration}s`,
            animationDelay:     `${p.delay}s`,
            filter:          `blur(${p.size > 2.5 ? 0.5 : 0}px)`,
          }}
        />
      ))}
    </div>
  )
}
