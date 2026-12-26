import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export default function TiltFrame({ image, name, className = '' }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x)
  const rotateY = useSpring(y)

  const tilt = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    y.set(((e.clientX - box.left) / box.width - 0.5) * 14)
    x.set((0.5 - (e.clientY - box.top) / box.height) * 14)
  }

  return (
    <motion.div
      onPointerMove={tilt}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-blue/20 ${className}`}
    >
      <div className="flex gap-1.5 p-3">
        <span className="size-3 rounded-full bg-blue" />
        <span className="size-3 rounded-full bg-violet" />
        <span className="size-3 rounded-full bg-line" />
      </div>
      <img src={image} alt={`${name} preview`} width="1200" height="750" loading="lazy" className="h-auto w-full" />
    </motion.div>
  )
}