import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

const branches = [
  { top: 55, label: 'EventSphere', detail: 'React frontend', href: '#projects', color: '#4c7dff' },
  { top: 180, label: 'Zippy Store', detail: 'E-commerce app', href: '#projects', color: '#9b7bff' },
  { top: 305, label: 'Open source', detail: 'SWoC, WOCS, ECWoC', href: '#open-source', color: '#46dcff' },
]

export default function BranchGraph() {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(null)

  const draw = (delay) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.4, delay, ease: 'easeInOut' },
  })

  return (
    <svg viewBox="0 0 440 450" className="mx-auto w-full max-w-lg overflow-visible" role="group" aria-label="My projects and open source work">
      <motion.path d="M50 15V440" fill="none" stroke="#39425a" strokeWidth="4" strokeLinecap="round" {...draw(0.1)} />
      <text x="62" y="20" fill="#9aa1b2" fontSize="13">main</text>

      {!reduce && (
        <circle r="4" fill="#eceef4">
          <animateMotion dur="4s" repeatCount="indefinite" path="M50 440V15" />
        </circle>
      )}

      {branches.map(({ top, label, detail, href, color }, index) => {
        const path = `M50 ${top} C50 ${top + 50} 130 ${top + 10} 130 ${top + 60} C130 ${top + 100} 50 ${top + 75} 50 ${top + 118}`
        const y = top + 60
        const delay = 0.5 + index * 0.35

        return (
          <motion.a
            key={label}
            href={href}
            className="group cursor-pointer"
            animate={{ opacity: hovered === null || hovered === index ? 1 : 0.3 }}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
          >
            {/* wide faint stroke = glow */}
            <motion.path d={path} fill="none" stroke={color} strokeWidth="14" strokeOpacity="0.15" {...draw(delay)} />
            <motion.path d={path} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" {...draw(delay)} />

            {!reduce &&
              [0, 1.5].map((offset) => (
                <circle key={offset} r="4.5" fill={color} stroke="#eceef4" strokeWidth="1.5">
                  <animateMotion dur="3s" begin={`${delay + offset}s`} repeatCount="indefinite" path={path} />
                </circle>
              ))}

            <circle cx="50" cy={top} r="7" fill="#0d0f14" stroke={color} strokeWidth="3" />
            <circle cx="50" cy={top + 118} r="5" fill={color} />

            <motion.g
              initial={reduce ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.8, type: 'spring' }}
            >
              {!reduce && (
                <circle cx="130" cy={y} r="10" fill="none" stroke={color} strokeWidth="2">
                  <animate attributeName="r" values="10;24" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx="130" cy={y} r="10" fill={color} />
              <rect x="160" y={y - 32} width="260" height="64" rx="14" fill="#151922" stroke={color} strokeOpacity="0.5" className="transition-all group-hover:[stroke-opacity:1] group-hover:[stroke-width:2.5]" />
              <text x="178" y={y - 4} fill="#eceef4" fontSize="19" fontWeight="700" className="font-display">{label}</text>
              <text x="178" y={y + 18} fill="#9aa1b2" fontSize="13">{detail}</text>
            </motion.g>
          </motion.a>
        )
      })}
    </svg>
  )
}