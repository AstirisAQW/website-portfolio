import { PROJECTS } from '../content/projects'
import { getSectionLabel } from '../content/sections'
import { ProjectItem } from './ProjectItem'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="pt-[4.5rem] pb-0 scroll-mt-16 desk:scroll-mt-4 focus:outline-none"
    >
      <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel('projects')}</h2>

      <div>
        {PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>

      {/* Section Divider */}
      <div
        aria-hidden="true"
        className="section-divider mt-[4.5rem] h-[1px] w-full origin-left bg-line"
      />
    </section>
  )
}
