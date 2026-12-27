import { useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { profile } from '../data/profile.js'

const ACCESS_KEY = '6777b812-cdbc-4f0f-ac1e-183128d90a40'
const field =
  'mt-2 w-full rounded-xl border border-line bg-bg p-3 text-ink placeholder:text-muted/60 focus:border-violet'
const messages = {
  success: 'Message sent. Thank you!',
  error: 'Could not send. Please email me directly.',
}

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const send = async (event) => {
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
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading title="Contact me" description="Have a project, an opportunity or an idea? Send me a message." />
          <p className="mb-5 font-semibold break-all">{profile.email}</p>
          <SocialLinks />
        </div>

        <form onSubmit={send} className="space-y-5 rounded-3xl border border-line bg-surface p-6 shadow-[0_0_50px_rgb(95_160_78/0.15)]">
          <label className="block">
            Name
            <input name="name" required placeholder="Your name" autoComplete="name" className={field} />
          </label>
          <label className="block">
            Email
            <input type="email" name="email" required placeholder="you@example.com" autoComplete="email" className={field} />
          </label>
          <label className="block">
            Message
            <textarea name="message" rows="5" required placeholder="Hi Suprio, I’d like to talk about..." className={field} />
          </label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <button type="submit" disabled={status === 'sending'} className="min-h-12 w-full rounded-xl bg-linear-to-r from-violet to-blue font-bold text-black transition hover:brightness-110 disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          <p role="status" className="min-h-6 text-center text-sm text-muted">{messages[status]}</p>
        </form>
      </div>
    </section>
  )
}