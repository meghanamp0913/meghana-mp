import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width  = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    let animId

    const onResize = () => {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    /* ── Floating pastel particles ── */
    const PARTICLE_COUNT = 55
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:    Math.random() * w,
      y:    Math.random() * h,
      r:    Math.random() * 2.8 + 1,
      dx:   (Math.random() - 0.5) * 0.3,
      dy:   -(Math.random() * 0.5 + 0.15),
      a:    Math.random() * 0.6 + 0.2,
      da:   (Math.random() - 0.5) * 0.006,
      color: [
        'rgba(192,132,252,',   // soft purple
        'rgba(236,72,153,',    // pink
        'rgba(56,189,248,',    // sky blue
        'rgba(251,146,60,',    // peach
        'rgba(167,243,208,',   // mint
        'rgba(253,186,116,',   // warm orange
      ][Math.floor(Math.random() * 6)],
    }))

    /* ── Large aurora orbs ── */
    const orbs = [
      { x: w * 0.08, y: h * 0.12, r: 420, color: [240,233,255], alpha: 0.55, dx:  0.12, dy:  0.08 },
      { x: w * 0.88, y: h * 0.08, r: 380, color: [255,232,240], alpha: 0.50, dx: -0.10, dy:  0.12 },
      { x: w * 0.50, y: h * 0.55, r: 320, color: [231,244,255], alpha: 0.45, dx:  0.08, dy: -0.14 },
      { x: w * 0.10, y: h * 0.80, r: 280, color: [255,240,227], alpha: 0.50, dx:  0.14, dy: -0.08 },
      { x: w * 0.85, y: h * 0.75, r: 350, color: [240,233,255], alpha: 0.40, dx: -0.12, dy: -0.10 },
      { x: w * 0.35, y: h * 0.25, r: 260, color: [255,232,240], alpha: 0.38, dx:  0.09, dy:  0.11 },
    ]

    let frame = 0
    const draw = () => {
      frame++
      ctx.clearRect(0, 0, w, h)

      /* ── Base: warm cream gradient ── */
      const base = ctx.createLinearGradient(0, 0, w, h)
      base.addColorStop(0.0, '#FFFDF8')
      base.addColorStop(0.4, '#FBF7FF')
      base.addColorStop(0.7, '#FFF8F5')
      base.addColorStop(1.0, '#F7F3FF')
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)

      /* ── Soft aurora orbs ── */
      orbs.forEach((o) => {
        o.x += o.dx
        o.y += o.dy
        if (o.x < -o.r || o.x > w + o.r) o.dx *= -1
        if (o.y < -o.r || o.y > h + o.r) o.dy *= -1

        const pulse = Math.sin(frame * 0.008 + orbs.indexOf(o)) * 0.08
        const alpha = Math.max(0.1, o.alpha + pulse)
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r)
        g.addColorStop(0,   `rgba(${o.color[0]},${o.color[1]},${o.color[2]},${alpha})`)
        g.addColorStop(0.5, `rgba(${o.color[0]},${o.color[1]},${o.color[2]},${alpha * 0.4})`)
        g.addColorStop(1,   `rgba(${o.color[0]},${o.color[1]},${o.color[2]},0)`)
        ctx.beginPath()
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      })

      /* ── Very subtle dot grid ── */
      ctx.save()
      const dotSpacing = 36
      for (let x = 0; x < w; x += dotSpacing) {
        for (let y = 0; y < h; y += dotSpacing) {
          ctx.beginPath()
          ctx.arc(x, y, 0.9, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(121,85,217,0.07)'
          ctx.fill()
        }
      }
      ctx.restore()

      /* ── Floating pastel particles ── */
      particles.forEach((p) => {
        p.x += p.dx
        p.y += p.dy
        p.a += p.da
        if (p.a > 0.75)  { p.a = 0.75;  p.da *= -1 }
        if (p.a < 0.1)   { p.a = 0.1;   p.da *= -1 }
        if (p.y < -20)   { p.y = h + 10; p.x = Math.random() * w }
        if (p.x < 0)     p.x = w
        if (p.x > w)     p.x = 0

        ctx.save()
        ctx.globalAlpha = p.a
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${p.a})`
        ctx.shadowBlur = p.r * 3
        ctx.shadowColor = `${p.color}0.4)`
        ctx.fill()
        ctx.restore()
      })

      /* ── Subtle diagonal aurora sweep ── */
      const sweep = Math.sin(frame * 0.004) * 0.015 + 0.018
      const ag = ctx.createLinearGradient(0, 0, w, h)
      ag.addColorStop(0.0, `rgba(192,132,252,${sweep})`)
      ag.addColorStop(0.3, `rgba(236,72,153,${sweep * 0.8})`)
      ag.addColorStop(0.6, `rgba(56,189,248,${sweep * 0.7})`)
      ag.addColorStop(1.0, `rgba(251,146,60,${sweep * 0.6})`)
      ctx.fillStyle = ag
      ctx.fillRect(0, 0, w, h)

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  )
}
