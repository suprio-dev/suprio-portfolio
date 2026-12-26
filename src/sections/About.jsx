import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24">
      <div className="container-page grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading title="About me" />
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}