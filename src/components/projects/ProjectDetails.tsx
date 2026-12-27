import type { Project } from '../../types'
import { ExternalLink } from '../ui/ExternalLink'
import { ProjectLinks } from './ProjectLinks'

interface ProjectDetailsProps {
  project: Project
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const primaryHref = project.demoUrl ?? project.sourceUrl

  return (
    <div className="min-w-0">
      <h3 className="text-[1.45rem] text-ink leading-snug mb-2">
        {primaryHref ? (
          <ExternalLink
            href={primaryHref}
            className="text-ink no-underline transition-colors hover:text-accent hover:underline"
          >
            {project.title}
          </ExternalLink>
        ) : (
          project.title
        )}
      </h3>

      <p className="text-[0.98rem] leading-[1.65] text-body mb-3.5">{project.summary}</p>

      <ul className="flex flex-wrap gap-1.5 mb-4" aria-label={`${project.title} technologies`}>
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-btn bg-card px-2.5 py-0.5 font-display text-[0.78rem] font-medium text-soft"
          >
            {tech}
          </li>
        ))}
      </ul>

      <ProjectLinks project={project} />
    </div>
  )
}
