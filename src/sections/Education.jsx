import { GraduationCap } from 'lucide-react'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { profile } from '../data/profile.js'

export default function Education() {
  const { institute, degree, duration } = profile.education

  return (
    <section id="education" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Education" />
        <Reveal className="flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
          <GraduationCap className="size-10 shrink-0 text-violet" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-semibold">{institute}</h3>
            <p className="mt-1 text-muted">{degree}</p>
            <p className="mt-1 text-sm text-blue">{duration}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}