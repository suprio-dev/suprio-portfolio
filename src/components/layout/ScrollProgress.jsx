import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const reduce = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-blue to-violet"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  )
}