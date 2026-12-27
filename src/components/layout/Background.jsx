import { useEffect, useRef } from 'react'

const colors = ['95,160,78', '59,130,246', '255,255,255']

const newStar = () => ({
  x: Math.random() * 2 - 1,
  y: Math.random() * 2 - 1,
  z: Math.random() * 0.9 + 0.1,
  color: colors[Math.floor(Math.random() * colors.length)],
})

export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stars = Array.from({ length: window.innerWidth < 768 ? 140 : 420 }, newStar)
    let speed = 0.003
    let lastScroll = window.scrollY
    let frame

    const draw = () => {
      const { width, height } = canvas
      ctx.clearRect(0, 0, width, height)
      speed += (0.003 - speed) * 0.04

      stars.forEach((star) => {
        star.z -= speed
        if (star.z <= 0.05) Object.assign(star, newStar(), { z: 1 })
        const at = (z) => [width / 2 + (star.x / z) * width * 0.3, height / 2 + (star.y / z) * height * 0.3]
        ctx.strokeStyle = `rgba(${star.color},${1 - star.z})`
        ctx.lineWidth = (1 - star.z) * 2.5
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(...at(star.z))
        ctx.lineTo(...at(star.z + speed * 5 + 0.002))
        ctx.stroke()
      })
      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      if (still) draw()
    }
    const scroll = () => {
      speed = Math.min(speed + Math.abs(window.scrollY - lastScroll) * 0.00015, 0.04)
      lastScroll = window.scrollY
    }
    const jump = () => { speed = 0.06 }

    resize()
    if (!still) frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pointerdown', jump)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pointerdown', jump)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora -top-40 -left-40 bg-blue" />
      <div className="aurora -right-40 -bottom-40 bg-violet [animation-delay:-9s]" />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}