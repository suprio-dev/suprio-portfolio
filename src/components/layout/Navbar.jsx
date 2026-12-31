import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { navigation } from '../../data/navigation.js'
import useActiveSection from '../../hooks/useActiveSection.js'

const sectionIds = ['home', ...navigation.map((link) => link.id)]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
        <a href="#home" aria-label="Back to top" className="font-display text-lg font-bold">
          <span className="text-violet">suprio</span>
          <span className="text-muted">@</span>
          <span className="text-blue">dev</span>
          <span className="text-ink">:~$</span>
          <span className="type-cursor" />
        </a>

        <ul className="hidden gap-5 md:flex lg:gap-7">
          {navigation.map(({ id, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                className={`text-sm font-medium transition-colors hover:text-ink ${active === id ? 'text-ink' : 'text-muted'}`}
              >
                {label}
              </a>
              {active === id && (
                <motion.span layoutId="nav-line" className="absolute -bottom-2 left-0 h-0.5 w-full bg-violet" />
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-11 place-items-center md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            className="absolute inset-x-0 top-full border-b border-line bg-bg px-5 py-3 md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-3 font-medium ${active === id ? 'text-violet' : 'text-muted'}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}