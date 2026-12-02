import { PROJECTS } from '../content/projects'
import { getSectionLabel } from '../content/sections'
import { ProjectItem } from './ProjectItem'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-line bg-ground/75 py-14 desk:py-20 scroll-mt-16 focus:outline-none"
    >
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <h2 className="reveal text-[2.1rem] mb-6">{getSectionLabel('projects')}</h2>

        <div>
          {PROJECTS.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
