import { useEffect, useRef } from 'react'

const PALETTES = {
  work: ['#ff1744', '#ff00ff', '#000000', '#ffffff'],
  'short-break': ['#ffea00', '#00e5ff', '#000000', '#ffffff'],
  'long-break': ['#2962ff', '#00e676', '#000000', '#ffffff']
}

export function ParticleBackground({ phase }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const phaseRef = useRef(phase)
  const rafRef = useRef(null)

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const count = Math.min(140, Math.max(60, Math.floor((width * height) / 14000)))
    particlesRef.current = Array.from({ length: count }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: 4 + Math.random() * 8,
      colorIdx: Math.floor(Math.random() * 4),
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.05
    }))

    const handleMove = e => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }
    const handleLeave = () => {
      mouseRef.current.x = -9999
      mouseRef.current.y = -9999
    }
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseleave', handleLeave)
    window.addEventListener('touchmove', e => {
      const t = e.touches[0]
      if (t) {
        mouseRef.current.x = t.clientX
        mouseRef.current.y = t.clientY
      }
    })

    function draw() {
      const palette = PALETTES[phaseRef.current] || PALETTES.work
      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.rot += p.rotSpeed
        if (p.x < -20) p.x = width + 20
        if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        if (p.y > height + 20) p.y = -20

        const dx = p.x - mouseRef.current.x
        const dy = p.y - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 160) {
          const force = (160 - dist) / 160
          p.x += (dx / dist) * force * 3
          p.y += (dy / dist) * force * 3
        }

        const color = palette[p.colorIdx % palette.length]
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = color
        ctx.strokeStyle = '#000'
        ctx.lineWidth = 2

        if (i % 3 === 0) {
          ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2)
          ctx.strokeRect(-p.r, -p.r, p.r * 2, p.r * 2)
        } else if (i % 3 === 1) {
          ctx.beginPath()
          ctx.arc(0, 0, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.moveTo(0, -p.r)
          ctx.lineTo(p.r, p.r)
          ctx.lineTo(-p.r, p.r)
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
        }
        ctx.restore()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < 14000) {
            const alpha = 1 - Math.sqrt(d2) / 120
            ctx.strokeStyle = `rgba(0,0,0,${alpha * 0.25})`
            ctx.lineWidth = 1.5
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.85
      }}
    />
  )
}
