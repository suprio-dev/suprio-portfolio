import ProjectCard from '../components/projects/ProjectCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24">
      <div className="container-page">
        <SectionHeading title="Featured projects" description="Two projects I’d like you to look at closely." />
        <div className="space-y-24">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}