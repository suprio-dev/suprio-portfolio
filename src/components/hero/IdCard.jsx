import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import me from '../../assets/images/me.jpeg'
import { profile } from '../../data/profile.js'

export default function IdCard() {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-150, 150], [-18, 18])
  const canDrag = window.matchMedia('(pointer: fine)').matches

  return (
    <motion.div
      className="mx-auto w-72 origin-top"
      animate={reduce ? undefined : { rotate: [-4, 4, -4] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="mx-auto h-24 w-3 bg-linear-to-b from-transparent to-blue" />
      <motion.div
        drag={canDrag}
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={0.5}
        style={{ x, rotate }}
        whileHover={{ scale: 1.04 }}
        className="rounded-3xl bg-linear-to-br from-blue via-violet to-white p-0.5 shadow-[0_20px_60px_rgb(95_160_78/0.4)] pointer-fine:cursor-grab"
      >
        <div className="rounded-[calc(1.5rem-2px)] bg-surface p-6 text-center">
          <div className="mx-auto h-2 w-12 rounded-full bg-line" />
          <img
            src={me}
            alt={profile.name}
            draggable="false"
            className="mx-auto mt-6 size-32 rounded-full border-4 border-violet object-cover"
          />
          <p className="mt-5 font-display text-xl font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-violet">Developer & Open Source Contributor</p>
          <p className="mt-5 rounded-lg bg-bg py-2 font-mono text-xs text-blue">&lt;code /&gt; · Kolkata</p>
        </div>
      </motion.div>
    </motion.div>
  )
}