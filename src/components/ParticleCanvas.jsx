import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 60

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

export default function ParticleCanvas({ isDark }) {
  const canvasRef = useRef(null)
  const animRef   = useRef(null)
  const particles = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Spawn particles
    particles.current = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: randomBetween(0, window.innerWidth),
      y: randomBetween(0, window.innerHeight),
      r: randomBetween(0.8, 2.5),
      dx: randomBetween(-0.25, 0.25),
      dy: randomBetween(-0.35, -0.08),   // generally float upward
      opacity: randomBetween(0.15, 0.6),
      pulse: randomBetween(0, Math.PI * 2),
      pulseSpeed: randomBetween(0.01, 0.03),
      hue: Math.random() > 0.55 ? 260 : 210,  // purple or blue
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.current.forEach(p => {
        p.pulse += p.pulseSpeed
        const alpha = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse))

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${alpha})`
        ctx.shadowBlur = 6
        ctx.shadowColor = `hsla(${p.hue}, 90%, 70%, 0.5)`
        ctx.fill()

        // connect nearby particles
        particles.current.forEach(q => {
          if (q === p) return
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `hsla(${p.hue}, 80%, 70%, ${(1 - dist / 100) * 0.07})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        })

        // Move
        p.x += p.dx
        p.y += p.dy

        // Wrap around
        if (p.y < -10) { p.y = canvas.height + 10; p.x = randomBetween(0, canvas.width) }
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
      })

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="particles"
      aria-hidden="true"
      style={{ opacity: isDark ? 0.45 : 0.2 }}
    />
  )
}
