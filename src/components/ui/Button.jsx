import { motion } from 'motion/react'

const styles = {
  primary: 'bg-blue text-bg hover:bg-violet',
  secondary: 'border border-line text-ink hover:border-blue',
}

export default function Button({ href, variant = 'primary', children }) {
  const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors'

  if (!href) {
    return (
      <span className={`${base} border border-dashed border-line text-muted`}>
        {children} (coming soon)
      </span>
    )
  }

  const external = href.startsWith('http')

  return (
    <motion.a
      href={href}
      className={`${base} ${styles[variant]}`}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  )
}