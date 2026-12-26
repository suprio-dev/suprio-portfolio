import { motion } from 'motion/react'
import { useState } from 'react'
import Button from '../ui/Button.jsx'

const PREVIEW_COUNT = 6

export default function ProjectCard({ project, reverse }) {
  const { name, type, description, highlights, stack, image, repoUrl, liveUrl } = project
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? highlights : highlights.slice(0, PREVIEW_COUNT)

  // Saves the mouse position for the spotlight
  const handlePointerMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`)
  }

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2">
      <div
        onPointerMove={handlePointerMove}
        className={`group relative overflow-hidden rounded-2xl border border-line transition-colors hover:border-blue ${reverse ? 'lg:order-2' : ''}`}
      >
        <img
          src={image}
          alt={`${name} preview`}
          width="1200"
          height="750"
          loading="lazy"
          className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),rgb(155_123_255/0.18),transparent_70%)] opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-violet">{type}</p>
        <h3 className="mt-2 text-3xl font-bold">{name}</h3>
        <p className="mt-4 leading-relaxed text-muted">{description}</p>

        <ul className="mt-6 grid list-disc gap-x-6 gap-y-2 pl-5 text-sm marker:text-blue sm:grid-cols-2">
          {visible.map((highlight) => (
            <motion.li key={highlight} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {highlight}
            </motion.li>
          ))}
        </ul>

        {highlights.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-2 min-h-11 text-sm font-semibold text-blue hover:underline"
          >
            {expanded ? 'Show fewer features' : `Show all ${highlights.length} features`}
          </button>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {stack.map((tech) => (
            <li key={tech} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={liveUrl}>View project</Button>
          <Button href={repoUrl} variant="secondary">Source code</Button>
        </div>
      </div>
    </article>
  )
}