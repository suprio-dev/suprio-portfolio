import { ArrowUp, GraduationCap, Mail, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'
import SocialLinks from '../ui/SocialLinks.jsx'

export default function Footer() {
  const details = [
    { icon: Mail, text: profile.email },
    { icon: MapPin, text: profile.location },
    { icon: GraduationCap, text: profile.education.institute },
  ]

  return (
    <footer className="overflow-hidden border-t border-line bg-bg">
      <div className="container-page grid grid-cols-2 gap-6 pt-8 md:grid-cols-[1.4fr_0.8fr_1.2fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-lg font-bold">
            <span className="text-violet">suprio</span>
            <span className="text-muted">@</span>
            <span className="text-blue">dev</span>
            <span className="text-ink">:~$</span>
            <span className="type-cursor" />
          </p>
          <p className="mt-3 mb-4 max-w-sm text-sm leading-relaxed text-muted">
            Computer Science undergraduate building web apps and contributing to open source.
          </p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Quick links</h2>
          <ul className="mt-2 text-sm">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="group inline-flex py-1 text-muted hover:text-ink">
                  <span className="mr-2 text-violet transition-transform group-hover:translate-x-1">›</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Details</h2>
          <ul className="mt-3 space-y-3 text-sm text-muted">
            {details.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-2">
                <Icon className="size-4 shrink-0 text-violet" aria-hidden="true" />
                <span className={`min-w-0 ${text.includes('@') ? 'break-all' : ''}`}>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.svg
        viewBox="0 0 1000 150"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mx-auto block h-20 w-full max-w-2xl p-4 select-none md:h-28 md:p-5"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <defs>
          <linearGradient id="footer-name" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="1" stopColor="#5fa04e" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <text x="10" y="142" textLength="980" lengthAdjust="spacingAndGlyphs" fontSize="190" fontWeight="700" fill="url(#footer-name)" className="font-display">
          SUPRIO
        </text>
      </motion.svg>

      <div className="border-t border-line">
        <div className="container-page flex items-center justify-between gap-4 py-1 text-xs text-muted">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home" className="flex min-h-10 items-center gap-1 hover:text-violet">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}