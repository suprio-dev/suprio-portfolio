import { motion } from 'motion/react'

const styles = {
  primary: 'bg-blue text-bg hover:bg-violet',
  secondary: 'border border-line text-ink hover:border-blue',
}

export default function Button({ href, variant = 'primary', children }) {
  // No link yet, so show nothing
  if (!href) return null

  const external = href.startsWith('http')

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors ${styles[variant]}`}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  )
}