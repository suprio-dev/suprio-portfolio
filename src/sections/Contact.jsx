import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { profile } from '../data/profile.js'

const ACCESS_KEY = '6777b812-cdbc-4f0f-ac1e-183128d90a40'

const field =
  'mt-2 w-full rounded-lg border border-line bg-bg px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-violet'

const iconBox = 'grid size-10 shrink-0 place-items-center rounded-lg bg-violet/10 text-violet'

const socials = [
  { label: 'GitHub', text: 'suprio-dev', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', text: 'Suprio Adhikary', href: profile.linkedin, icon: FaLinkedinIn },
]

const messages = {
  success: 'Message sent. Thank you!',
  error: 'Could not send. Please email me directly.',
}

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const sendMessage = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    data.append('subject', 'New message from my portfolio')
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Get in touch" description="Send me a message, or reach me directly." />

        <Reveal className="grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-[2fr_3fr]">
          <div className="min-w-0 space-y-6 border-b border-line p-6 sm:p-8 lg:border-r lg:border-b-0">
            <div className="flex items-center gap-4">
              <span className={iconBox}>
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">Email</p>
                <a href={`mailto:${profile.email}`} className="text-sm font-semibold break-all hover:text-violet">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email'}
                className="grid size-10 shrink-0 place-items-center rounded-lg text-muted hover:text-violet"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>

            {socials.map(({ label, text, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                <span className={iconBox}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block text-sm font-semibold group-hover:text-violet">{text}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted group-hover:text-violet" aria-hidden="true" />
              </a>
            ))}

            <div className="flex items-center gap-4">
              <span className={iconBox}>
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="text-sm font-semibold">Kolkata, India</p>
              </div>
            </div>
          </div>

          <form onSubmit={sendMessage} className="min-w-0 space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className={field} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              Message
              <textarea name="message" rows="5" required placeholder="Write your message..." className={`${field} resize-none`} />
            </label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-violet to-blue font-bold text-black transition hover:brightness-110 disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="min-h-5 text-center text-sm text-muted">
              {messages[status]}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}