import { ArrowUpRight, GitPullRequest } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { openSource } from '../data/openSource.js'
import { profile } from '../data/profile.js'

export default function OpenSource() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  const orbTop = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <section id="open-source" className="overflow-x-clip border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Open Source Contributor" description="Programs I’ve taken part in while learning to work on shared codebases." />

        <div ref={ref} className="relative">
          <div aria-hidden="true" className="absolute inset-y-0 left-5 w-1 -translate-x-1/2 rounded bg-line md:left-1/2">
            <motion.div
              className="h-full w-full origin-top rounded bg-linear-to-b from-blue via-violet to-blue shadow-[0_0_20px_4px_rgb(155_123_255/0.6)]"
              style={{ scaleY: reduce ? 1 : progress }}
            />
            {!reduce && (
              <motion.span className="absolute left-1/2 -mt-3 -ml-3 size-6 rounded-full bg-ink shadow-[0_0_30px_10px_rgb(76_125_255/0.8)]" style={{ top: orbTop }} />
            )}
          </div>

          <ol className="space-y-14">
            {openSource.map(({ id, short, name, status, links }, index) => {
              const right = index % 2 === 1
              return (
                <li key={id} className="relative pl-14 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
                  <motion.span
                    aria-hidden="true"
                    className="absolute top-6 left-0 z-10 grid size-10 place-items-center rounded-full border-2 bg-bg md:left-[calc(50%-1.25rem)]"
                    initial={{ scale: 0.7, borderColor: '#262c3a', color: '#9aa1b2' }}
                    whileInView={{ scale: 1.2, borderColor: '#9b7bff', color: '#eceef4' }}
                    viewport={{ margin: '0px 0px -35% 0px' }}
                  >
                    <GitPullRequest className="size-5" />
                  </motion.span>

                  <motion.div
                    className={`glow-card ${right ? 'md:col-start-2' : ''}`}
                    initial={{ opacity: 0, x: right ? 80 : -80, rotate: right ? 3 : -3 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                  >
                    <p className="font-display text-4xl font-bold text-violet">{short}</p>
                    <h3 className="mt-2 text-lg font-semibold">{name}</h3>
                    {status && <p className="mt-2 text-sm text-blue">{status}</p>}
                    {links.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-4">
                        {links.map(({ label, url }) => (
                          <li key={url}>
                            <a href={url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm font-semibold text-blue hover:underline">
                              {label}
                              <ArrowUpRight className="size-4" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-4 text-sm text-muted">Contribution links coming soon.</p>
                    )}
                  </motion.div>
                </li>
              )
            })}
          </ol>
        </div>

        <a href={profile.github} target="_blank" rel="noreferrer" className="mt-12 inline-block font-semibold text-blue hover:underline">
          See my work on GitHub
        </a>
      </div>
    </section>
  )
}