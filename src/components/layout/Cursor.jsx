import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const colors = ['#5fa04e', '#3b82f6', '#ffffff']

function Trail({ x, y, stiffness, size, color }) {
  const tx = useSpring(x, { stiffness, damping: 25 })
  const ty = useSpring(y, { stiffness, damping: 25 })

  return (
    <motion.div className="fixed top-0 left-0 z-200" style={{ x: tx, y: ty }}>
      <div className="-translate-1/2 rounded-full opacity-70" style={{ width: size, height: size, background: color }} />
    </motion.div>
  )
}

function Blast({ x, y, onDone }) {
  return (
    <div className="fixed z-200" style={{ left: x, top: y }}>
      <motion.span
        className="absolute -top-6 -left-6 size-12 rounded-full border-2 border-violet"
        initial={{ scale: 0.2, opacity: 1 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 0.6 }}
        onAnimationComplete={onDone}
      />
      {Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="absolute -top-1 -left-1 size-2 rounded-full"
            style={{ background: colors[i % colors.length] }}
            initial={{ x: 0, y: 0, scale: 1 }}
            animate={{ x: Math.cos(angle) * 45, y: Math.sin(angle) * 45, scale: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        )
      })}
    </div>
  )
}

export default function Cursor() {
  const [fine] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [blasts, setBlasts] = useState([])
  const [mode, setMode] = useState('normal')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const root = document.documentElement
    if (fine) root.classList.add('custom-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (e.target.closest('input, textarea')) setMode('text')
      else setMode(e.target.closest('a, button, summary') ? 'link' : 'normal')
    }
    // pointerup does not fire when a finger is scrolling, only on a real tap
    const blast = (e) =>
      setBlasts((list) => [...list, { id: e.timeStamp, x: e.clientX, y: e.clientY }])

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', blast)
    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', blast)
    }
  }, [fine, x, y])

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {fine && mode !== 'text' && (
        <>
          <Trail x={x} y={y} stiffness={400} size={9} color="#5fa04e" />
          <Trail x={x} y={y} stiffness={220} size={7} color="#3b82f6" />
          <Trail x={x} y={y} stiffness={120} size={5} color="#ffffff" />
          <motion.div className="fixed top-0 left-0 z-200" style={{ x, y }}>
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              className="origin-top-left drop-shadow-[0_0_8px_#5fa04e]"
              animate={{ scale: mode === 'link' ? 1.35 : 1, rotate: mode === 'link' ? -12 : 0 }}
            >
              <path d="M1 1 25 11 14 14 11 25Z" fill={mode === 'link' ? '#3b82f6' : '#5fa04e'} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </motion.svg>
          </motion.div>
        </>
      )}

      {blasts.map((item) => (
        <Blast
          key={item.id}
          x={item.x}
          y={item.y}
          onDone={() => setBlasts((list) => list.filter((b) => b.id !== item.id))}
        />
      ))}
    </div>
  )
}