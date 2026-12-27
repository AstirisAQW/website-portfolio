import { PROJECTS } from '../../content/projects'
import { Section } from '../ui/Section'
import { ProjectItem } from './ProjectItem'

export function ProjectsSection() {
  return (
    <Section id="projects" background="bg-ground/75">
      <div className="pt-2">
        {PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
