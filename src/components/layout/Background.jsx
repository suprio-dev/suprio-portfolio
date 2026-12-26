import { useEffect, useRef } from 'react'

const COLORS = ['76,125,255', '155,123,255', '70,220,255']
const random = (min, max) => min + Math.random() * (max - min)
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]

export default function Background() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let nodes = []
    let sparks = []
    let stars = []
    let frame
    let last = performance.now()

    const line = (x1, y1, x2, y2, color, alpha, size = 1) => {
      ctx.strokeStyle = `rgba(${color},${alpha})`
      ctx.lineWidth = size
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    const dot = (x, y, radius, color, alpha) => {
      ctx.fillStyle = `rgba(${color},${alpha})`
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    const draw = (now) => {
      const step = Math.min((now - last) / 16.7, 3)
      last = now
      ctx.clearRect(0, 0, width, height)

      nodes.forEach((node, i) => {
        node.x += node.vx * step
        node.y += node.vy * step
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        const dx = node.x - mouse.x
        const dy = node.y - mouse.y
        const distance = Math.hypot(dx, dy)
        if (distance < 180) {
          line(node.x, node.y, mouse.x, mouse.y, node.color, 1 - distance / 180, 1.5)
          node.x += (dx / (distance || 1)) * 1.2 * step
          node.y += (dy / (distance || 1)) * 1.2 * step
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j]
          const gap = Math.hypot(node.x - other.x, node.y - other.y)
          if (gap < 130) line(node.x, node.y, other.x, other.y, node.color, 0.3 * (1 - gap / 130))
        }
        dot(node.x, node.y, node.size, node.color, 0.8)
      })

      if (!still && stars.length < 3 && Math.random() < 0.015) {
        stars.push({ x: random(0, width), y: random(0, height / 2), life: 1, color: pick() })
      }
      stars.forEach((star) => {
        star.x += 11 * step
        star.y += 5 * step
        star.life -= 0.012 * step
        line(star.x, star.y, star.x - 110, star.y - 50, star.color, star.life, 2)
      })
      stars = stars.filter((star) => star.life > 0)

      sparks.forEach((spark) => {
        spark.x += spark.vx * step
        spark.y += spark.vy * step
        spark.life -= 0.02 * step
        dot(spark.x, spark.y, 2.5, spark.color, spark.life)
      })
      sparks = sparks.filter((spark) => spark.life > 0)

      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const widthChanged = width !== window.innerWidth
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      if (widthChanged) {
        const count = Math.min(Math.floor(width / 13), 110)
        nodes = Array.from({ length: count }, () => ({
          x: random(0, width),
          y: random(0, height),
          vx: random(-0.6, 0.6),
          vy: random(-0.6, 0.6),
          size: random(1, 2.8),
          color: pick(),
        }))
      }
      if (still) draw(performance.now())
    }

    const move = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const leave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    const burst = (event) => {
      if (still) return
      for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2
        const speed = random(1.5, 6)
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: pick(),
        })
      }
    }

    resize()
    if (!still) frame = requestAnimationFrame(draw)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', leave)
    window.addEventListener('pointerdown', burst)
    document.documentElement.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', leave)
      window.removeEventListener('pointerdown', burst)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="aurora -top-40 -left-40 bg-blue" />
      <div className="aurora -right-40 -bottom-40 bg-violet [animation-delay:-9s]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}