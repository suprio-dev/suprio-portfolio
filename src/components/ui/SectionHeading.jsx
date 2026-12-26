import Reveal from './Reveal.jsx'

export default function SectionHeading({ title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-relaxed text-muted">{description}</p>}
    </Reveal>
  )
}