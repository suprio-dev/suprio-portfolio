import { motion } from 'motion/react'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { techStack } from '../data/techStack.js'

const pop = {
  hidden: { opacity: 0, scale: 0.4, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 220, damping: 14 } },
}

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Tech stack" description="The tools I build with, and what I’m learning next." />
        <div className="space-y-10">
          {techStack.map(({ title, note, items }) => (
            <div key={title}>
              <h3 className="text-lg font-semibold">{title}{note && <span className="ml-3 text-sm text-violet">{note}</span>}</h3>
              <motion.ul className="mt-4 flex flex-wrap gap-4" initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ staggerChildren: 0.07 }}>
                {items.map(({ name, icon: Icon, color }, i) => (
                  <motion.li key={name} variants={pop} whileHover={{ scale: 1.1, rotate: -3 }} style={{ '--c': color }}
                    className="flex items-center gap-3 rounded-2xl border border-(--c)/40 bg-(--c)/10 px-5 py-3 font-medium transition-shadow hover:shadow-[0_0_28px_var(--c)]">
                    <span className="float-icon" style={{ animationDelay: `${i * -0.4}s` }}>
                      <Icon className="size-6 text-(--c)" aria-hidden="true" />
                    </span>
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}