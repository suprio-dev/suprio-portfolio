import { AnimatePresence, motion } from 'motion/react'
import { navigation } from '../../data/navigation.js'

export default function MobileMenu({ open, active, onClose }) {
  return (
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
                onClick={onClose}
                className={`block py-3 font-medium ${active === id ? 'text-blue' : 'text-muted'}`}
              >
                {label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </AnimatePresence>
  )
}