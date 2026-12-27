import type { Project } from '../../types'
import { ExternalLinkIcon, GitHubIcon } from '../ui/Icons'
import { LinkButton } from '../ui/LinkButton'

interface ProjectLinksProps {
  project: Project
}

export function ProjectLinks({ project }: ProjectLinksProps) {
  if (!project.demoUrl && !project.sourceUrl) return null

  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.demoUrl && (
        <LinkButton variant="primary" size="sm" href={project.demoUrl} external>
          <ExternalLinkIcon />
          <span>View project</span>
        </LinkButton>
      )}

      {project.sourceUrl && (
        <LinkButton variant="outline" size="sm" href={project.sourceUrl} external>
          <GitHubIcon />
          <span>View source</span>
        </LinkButton>
      )}
    </div>
  )
}
