import { useEffect, useRef, useState } from 'react'

export function IntroSplash({ onComplete }) {
  const canvasRef = useRef(null)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animationId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const buildParticles = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight

      const offscreen = document.createElement('canvas')
      offscreen.width = width
      offscreen.height = height
      const octx = offscreen.getContext('2d')

      const fontSize = Math.min(Math.max(width * 0.115, 42), 148)
      octx.fillStyle = '#ffffff'
      octx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.fillText('MRIDUL KUMAR', width / 2, height / 2)

      const imageData = octx.getImageData(0, 0, width, height).data
      const step = width < 640 ? 4 : 5
      const particles = []

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imageData[(y * width + x) * 4 + 3]
          if (alpha > 140) {
            const t = (x - width * 0.15) / (width * 0.7)
            let color = '#60a5fa'
            if (t < 0.28) color = '#f59e0b'
            else if (t < 0.55) color = '#c084fc'
            else if (t < 0.8) color = '#818cf8'

            particles.push({
              x: Math.random() * width,
              y: Math.random() * height,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
              size: Math.random() * 1.8 + 1.5,
              color,
            })
          }
        }
      }
      return particles
    }

    let particles = buildParticles()
    const startTime = performance.now()
    const formDuration = 3400
    const totalDuration = 4300

    const render = (now) => {
      const elapsed = now - startTime
      const scattering = elapsed > formDuration

      ctx.fillStyle = 'rgba(5, 7, 12, 0.34)'
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!scattering) {
          const dx = p.tx - p.x
          const dy = p.ty - p.y
          p.vx = (p.vx + dx * 0.032) * 0.84
          p.vy = (p.vy + dy * 0.032) * 0.84
        } else {
          // Gentle outward burst dissolve
          const dx = p.x - width / 2
          const dy = p.y - height / 2
          p.vx += dx * 0.004 + (Math.random() - 0.5) * 0.8
          p.vy += dy * 0.004 + (Math.random() - 0.5) * 0.8
        }
        p.x += p.vx
        p.y += p.vy

        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }

      if (elapsed < totalDuration) {
        animationId = requestAnimationFrame(render)
      } else {
        setExiting(true)
        setTimeout(onComplete, 400)
      }
    }

    animationId = requestAnimationFrame(render)

    const onResize = () => {
      particles = buildParticles()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', onResize)
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    setTimeout(onComplete, 220)
  }

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="Portfolio intro animation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-end bg-[#05070c] pb-12 transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
