import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const words = ['I build React apps.', 'I contribute to open source.', 'I learn by building real projects.']
// English version chaile upor er line ta change kor

export default function Typewriter() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const word = words[index]

  useEffect(() => {
    if (reduce) return
    const full = !deleting && length === word.length
    const timer = setTimeout(() => {
      if (full) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else setLength((n) => n + (deleting ? -1 : 1))
    }, full ? 1500 : deleting ? 35 : 70)
    return () => clearTimeout(timer)
  }, [length, deleting, word, reduce])

  return (
    <p className="mt-3 min-h-14 font-mono text-lg text-blue">
      &gt; {reduce ? words[0] : word.slice(0, length)}
      <span className="animate-pulse">▍</span>
    </p>
  )
}