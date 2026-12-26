import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="group flex min-h-11 items-center gap-2 hover:text-ink">
          Back to top
          <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}