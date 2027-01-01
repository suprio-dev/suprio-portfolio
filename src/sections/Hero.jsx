import { MapPin } from 'lucide-react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react'
import LiveTerminal from '../components/hero/LiveTerminal.jsx'
import ScrambleText from '../components/hero/ScrambleText.jsx'
import Typewriter from '../components/hero/Typewriter.jsx'
import Button from '../components/ui/Button.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { profile } from '../data/profile.js'
import { fadeUp, stagger } from '../utils/motion.js'

export default function Hero() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const spotlight = useMotionTemplate`radial-gradient(450px circle at ${x}px ${y}px, rgb(76 125 255 / 0.1), transparent 70%)`

  const handlePointerMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - box.left)
    y.set(event.clientY - box.top)
  }

  return (
    <section id="home" onPointerMove={handlePointerMove} className="relative flex min-h-svh items-center pt-24 pb-16">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.div className="min-w-0" variants={stagger} initial="hidden" animate="visible">
          <motion.p variants={fadeUp} className="flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </motion.p>
          <motion.h1 variants={fadeUp} className="name-shine mt-4 min-h-[2em] text-5xl leading-none font-bold sm:text-7xl">
            <ScrambleText text={profile.name} />
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 text-lg font-semibold text-violet">
            {profile.role}
          </motion.p>
          <motion.div variants={fadeUp}>
            <Typewriter />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl leading-relaxed text-muted">
            {profile.intro}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects">View projects</Button>
            <Button href="#contact" variant="secondary">Contact me</Button>
            <SocialLinks />
          </motion.div>
        </motion.div>

       <LiveTerminal />
      </div>
    </section>
  )
}