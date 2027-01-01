import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { SiExpress, SiJavascript, SiNodedotjs, SiReact } from 'react-icons/si'

const js = { text: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' }
const react = { text: 'React', icon: SiReact, color: '#61DAFB' }
const node = { text: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' }
const express = { text: 'Express.js', icon: SiExpress, color: '#FFFFFF' }

const script = [
  { cmd: 'whoami', out: [{ text: 'Suprio Adhikary' }, { text: 'CS Undergraduate' }] },
  { cmd: 'cat location.txt', out: [{ text: '📍 Kolkata, India' }] },
  { cmd: 'cat skills.txt', pills: true, out: [js, react] },
  { cmd: 'cat learning.txt', pills: true, out: [node, express] },
  { cmd: 'ls projects/', out: [{ text: 'EventSphere/' }] },
]

const badges = [
  { ...js, position: '-top-6 -left-6' },
  { ...node, position: 'top-1/3 -right-6' },
  { ...express, position: '-bottom-5 left-10' },
]

const flies = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  color: i % 2 ? '#5fa04e' : '#3b82f6',
}))

const list = { visible: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, x: -16, scale: 0.8 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 18 } },
}

function Prompt() {
  return (
    <>
      <span className="text-violet">➜ </span>
      <span className="text-blue">~/suprio </span>
    </>
  )
}

function Blast({ left, top }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute" style={{ left, top }}>
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="absolute size-1.5 rounded-full"
            style={{ background: ['#5fa04e', '#3b82f6', '#ffffff'][i % 3] }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(angle) * 55, y: Math.sin(angle) * 55, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )
      })}
    </span>
  )
}

export default function LiveTerminal() {
  const reduce = useReducedMotion()
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 150, damping: 15 })
  const rotateY = useSpring(tiltY, { stiffness: 150, damping: 15 })

  const done = reduce ? script.length : line
  const current = script[done]
  const running = Boolean(current) && chars === current.cmd.length

  useEffect(() => {
    if (reduce) return
    const delay = !current ? 3000 : running ? 700 : chars === 0 ? 500 : 70
    const timer = setTimeout(() => {
      if (!current) {
        setLine(0) // start the loop again
      } else if (running) {
        setLine(line + 1)
        setChars(0)
      } else {
        setChars(chars + 1)
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [line, chars, reduce, current, running])

  const tilt = (event) => {
    if (reduce || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 16)
    tiltX.set((0.5 - (event.clientY - box.top) / box.height) * 16)
  }

  return (
    <motion.div
      className="relative mx-auto w-full max-w-md min-w-0"
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', delay: 0.3 }}
    >
      <motion.div
        onPointerMove={tilt}
        onPointerLeave={() => { tiltX.set(0); tiltY.set(0) }}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="term"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f56]" />
          <span className="size-3 rounded-full bg-[#ffbd2e]" />
          <span className="size-3 rounded-full bg-[#27c93f]" />
          <span className="flex-1 text-center font-mono text-xs text-muted">suprio@dev: zsh</span>
        </div>

        <div className="relative flex h-[32rem] flex-col justify-start overflow-hidden p-5 font-mono text-sm leading-7">
          {!reduce && flies.map((fly, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute size-1 rounded-full"
              style={{ left: fly.left, top: fly.top, background: fly.color, boxShadow: `0 0 8px 2px ${fly.color}` }}
              animate={{ x: [0, 18, -12, 0], y: [0, -22, 10, 0], opacity: [0.1, 0.9, 0.3, 0.1] }}
              transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
            />
          ))}

          {script.slice(0, done).map(({ cmd, out, pills }) => (
            <div key={cmd} className="relative mb-2">
              <p><Prompt />{cmd}</p>
              <motion.ul variants={list} initial="hidden" animate="visible" className={pills ? 'flex flex-wrap gap-2 py-1' : ''}>
                {out.map(({ text, icon: Icon, color }) => (
                  <motion.li
                    key={text}
                    variants={item}
                    className={pills ? 'flex items-center gap-2 rounded-full border border-line bg-surface px-3' : 'text-muted'}
                  >
                    {Icon && <Icon className="size-4" style={{ color }} aria-hidden="true" />}
                    {text}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}

          <p className="relative">
            <Prompt />
            {current?.cmd.slice(0, chars)}
            <span className="type-cursor" />
          </p>

          {!reduce && done > 0 && (
            <Blast key={done} left={`${25 + ((done * 29) % 55)}%`} top={`${20 + ((done * 23) % 50)}%`} />
          )}
        </div>
      </motion.div>

      {badges.map(({ text, icon: Icon, color, position }, i) => (
        <motion.span
          key={text}
          aria-hidden="true"
          className={`absolute ${position} hidden size-12 place-items-center rounded-2xl border border-line bg-surface sm:grid`}
          style={{ color, boxShadow: `0 0 24px ${color}55` }}
          animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="size-6" />
        </motion.span>
      ))}
    </motion.div>
  )
}