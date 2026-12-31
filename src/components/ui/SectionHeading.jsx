import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

export default function SectionHeading({ title, description }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()
  const [length, setLength] = useState(0)

  useEffect(() => {
    if (!seen || reduce || length >= title.length) return
    const timer = setTimeout(() => setLength(length + 1), 65)
    return () => clearTimeout(timer)
  }, [seen, reduce, length, title])

  const shown = reduce ? title : title.slice(0, length)
  const slug = title.toLowerCase().replace(/[^a-z]+/g, '-')

  return (
    <div ref={ref} className="mb-12 max-w-2xl">
      <p className="font-mono text-sm text-violet">~/suprio/{slug} $</p>
      <h2 className="relative mt-2 text-3xl font-bold sm:text-5xl">
        <span className="sr-only">{title}</span>
        {/* invisible copy keeps the height steady while typing */}
        <span aria-hidden="true" className="invisible">{title}_</span>
        <span aria-hidden="true" className="absolute inset-0">
          {shown}
          <span className="type-cursor" />
        </span>
      </h2>
      <div
        className="mt-4 h-1 rounded bg-linear-to-r from-violet via-blue to-transparent transition-all duration-1000"
        style={{ width: seen ? '10rem' : 0 }}
      />
      {description && <p className="mt-4 leading-relaxed text-muted">{description}</p>}
    </div>
  )
}