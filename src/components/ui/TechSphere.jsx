import { useEffect, useRef } from 'react'
import { techStack } from '../../data/techStack.js'

const items = techStack.flatMap((group) => group.items)

export default function TechSphere() {
  const boxRef = useRef(null)
  const refs = useRef([])

  useEffect(() => {
    const box = boxRef.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const spin = { x: 0.002, y: 0.004 }
    let angleX = 0
    let angleY = 0
    let frame

    const draw = () => {
      const radius = box.clientWidth / 2 - 40
      angleX += spin.x
      angleY += spin.y

      refs.current.forEach((el, i) => {
        if (!el) return
        const h = 1 - (2 * (i + 0.5)) / items.length
        const r = Math.sqrt(1 - h * h)
        const turn = i * 2.4 + angleY
        const x = Math.cos(turn) * r
        const z0 = Math.sin(turn) * r
        const y = h * Math.cos(angleX) - z0 * Math.sin(angleX)
        const z = h * Math.sin(angleX) + z0 * Math.cos(angleX)
        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.75 + (z + 1) * 0.25})`
        el.style.opacity = 0.3 + (z + 1) * 0.35
        el.style.zIndex = Math.round((z + 1) * 50)
      })
      if (!still) frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      const rect = box.getBoundingClientRect()
      spin.y = ((e.clientX - rect.left) / rect.width - 0.5) * 0.03
      spin.x = ((e.clientY - rect.top) / rect.height - 0.5) * 0.03
    }

    draw()
    box.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      box.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div ref={boxRef} aria-hidden="true" className="relative isolate mx-auto mb-12 aspect-square w-full max-w-lg">
      {items.map(({ name, icon: Icon }, i) => (
        <span key={name} ref={(el) => { refs.current[i] = el }} className="absolute top-1/2 left-1/2 flex flex-col items-center gap-1 text-xs whitespace-nowrap">
          <Icon className="size-8 text-blue drop-shadow-[0_0_10px_#4c7dff]" />
          {name}
        </span>
      ))}
    </div>
  )
}