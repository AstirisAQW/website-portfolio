import { useRef } from 'react'
import { PROJECTS } from '../content/projects'
import { getSectionLabel } from '../content/sections'
import { useProjectImageReveal } from '../motion/useSectionMotion'
import { ProjectItem } from './ProjectItem'

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useProjectImageReveal(sectionRef)

  return (
    <section ref={sectionRef} id="projects" className="pt-[4.5rem] pb-0 scroll-mt-4">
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
