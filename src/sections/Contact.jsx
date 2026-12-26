import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const [status, setStatus] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="border-t border-line py-28 text-center">
      <Reveal className="container-page flex flex-col items-center">
        <h2 className="text-4xl font-bold sm:text-5xl">Let’s build something</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted">
          Have a project, an opportunity or an open source idea? Send me an email.
        </p>
        <p className="mt-6 font-semibold break-all">{profile.email}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={`mailto:${profile.email}`}>Email me</Button>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-5 text-sm font-semibold hover:border-blue"
          >
            {status === 'copied' ? <Check className="size-4" /> : <Copy className="size-4" />}
            {status === 'copied' ? 'Email copied' : 'Copy email'}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-5 text-sm text-muted">
          {status === 'failed' && 'Couldn’t copy. Please select the address above.'}
        </p>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </Reveal>
    </section>
  )
}