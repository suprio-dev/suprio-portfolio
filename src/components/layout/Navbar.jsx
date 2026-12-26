import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { navigation } from '../../data/navigation.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import MobileMenu from './MobileMenu.jsx'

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
        <a href="#home" aria-label="Back to top" className="font-mono text-base font-bold">
  <span className="text-blue">suprio</span>
  <span className="text-muted">@</span>
  <span className="text-violet">dev</span>
  <span className="text-muted">:~$</span>
  <span className="animate-pulse">_</span>
</a>

        <ul className="hidden gap-7 md:flex">
          {navigation.map(({ id, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                className={`text-sm font-medium transition-colors hover:text-ink ${active === id ? 'text-ink' : 'text-muted'}`}
              >
                {label}
              </a>
              {active === id && (
                <motion.span layoutId="nav-line" className="absolute -bottom-2 left-0 h-0.5 w-full bg-blue" />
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
      <MobileMenu open={open} active={active} onClose={() => setOpen(false)} />
    </header>
  )
}