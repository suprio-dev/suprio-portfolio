import { motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { openSource } from '../data/openSource.js'
import { profile } from '../data/profile.js'

const username = profile.github.split('/').pop()
const shades = ['#1b2120', '#1f4d2a', '#38753a', '#5fa04e', '#8ee07a']

function Graph() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.3 })
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [tip, setTip] = useState('Hover or tap a square')

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true))
  }, [])

  return (
    <div ref={ref} className="glow-card">
      <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-semibold hover:text-violet">
        <FaGithub className="size-7 text-violet" aria-hidden="true" />
        @{username}
      </a>

      {!data ? (
        <p className="mt-4 text-muted">{failed ? 'Graph unavailable right now. Visit my GitHub.' : 'Loading activity...'}</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted">{data.total.lastYear} contributions in the last year</p>
          <div className="mt-5 overflow-x-auto pb-2" dir="rtl">
            <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]" dir="ltr">
              {data.contributions.map(({ date, count, level }, i) => (
                <span
                  key={date}
                  onPointerEnter={() => setTip(`${count} contributions on ${date}`)}
                  className={`size-3 rounded-[3px] hover:ring-2 hover:ring-white ${seen ? 'cell-in' : 'opacity-0'}`}
                  style={{
                    backgroundColor: shades[level],
                    animationDelay: `${Math.floor(i / 7) * 25}ms`,
                    gridRowStart: i === 0 ? new Date(`${date}T00:00`).getDay() + 1 : undefined,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-2 font-mono text-xs text-blue">{tip}</p>
        </>
      )}
    </div>
  )
}

const grow = {
  initial: { scaleY: 0 },
  whileInView: { scaleY: 1 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function OpenSource() {
  return (
    <section id="open-source" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Open Source Contributor" description="My GitHub activity and the programs I’ve taken part in." />
        <Graph />

        <motion.div {...grow} className="mx-auto h-10 w-0.5 origin-top bg-violet" />

        <ul className="grid gap-x-6 md:grid-cols-3">
          {openSource.map(({ id, short, name, links }, i) => (
            <li key={id} className="flex flex-col items-center">
              <motion.span {...grow} className="h-8 w-0.5 origin-top bg-linear-to-b from-violet to-blue" />
              <motion.div
                initial={{ opacity: 0, y: 30, rotateX: 60 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glow-card w-full text-center"
              >
                <p className="font-display text-3xl font-bold text-violet">{short}</p>
                <h3 className="mt-2 font-semibold">{name}</h3>
                {links.map(({ label, url }) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className="mt-3 block text-sm text-blue hover:underline">{label}</a>
                ))}
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}