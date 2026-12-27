import ProjectCard from '../components/projects/ProjectCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24">
      <div className="container-page space-y-12">
        <SectionHeading title="Featured project" />
        {projects.map((project) => (
          <Reveal key={project.id}><ProjectCard project={project} /></Reveal>
        ))}
      </div>
    </section>
  )
}