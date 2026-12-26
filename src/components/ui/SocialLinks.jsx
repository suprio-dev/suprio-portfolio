import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { profile } from '../../data/profile.js'

const links = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export default function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="grid size-11 place-items-center rounded-lg border border-line text-muted transition hover:-translate-y-0.5 hover:border-blue hover:text-ink"
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}