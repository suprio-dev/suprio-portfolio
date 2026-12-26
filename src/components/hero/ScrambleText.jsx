import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const symbols = '!<>/{}[]#$%&*01'

export default function ScrambleText({ text }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (reduce) return
    let step = 0
    const timer = setInterval(() => {
      step += 0.5
      setShown([...text].map((char, i) => (i < step || char === ' ' ? char : symbols[Math.floor(Math.random() * symbols.length)])).join(''))
      if (step >= text.length) clearInterval(timer)
    }, 45)
    return () => clearInterval(timer)
  }, [text, reduce])

  return <span aria-label={text}>{reduce ? text : shown}</span>
}