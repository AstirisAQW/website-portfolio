import { SITE } from '../content/site'
import type { Project } from '../types/project'

interface ProjectItemProps {
  project: Project
}

export function ProjectItem({ project }: ProjectItemProps) {
  return (
    <article className="reveal grid grid-cols-1 desk:grid-cols-[200px_1fr] gap-5 desk:gap-6 items-start border-t border-line py-8 first:border-t-0 first:pt-2 last:pb-0">
      {/* Left Column: Fixed-Width Visual Thumbnail (or typographic tile when no screenshot exists) */}
      {project.image ? (
        <div className="project-image-frame overflow-hidden rounded-[6px] bg-card border border-line text-soft">
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className="block w-full h-auto object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full flex-col justify-between rounded-[6px] border border-line bg-card p-3.5 font-mono text-[11px] text-soft select-none"
        >
          <span className="text-accent font-semibold">~/projects/{project.id}</span>
          <span className="truncate text-[10px] text-soft">{project.stack.join(' · ')}</span>
        </div>
      )}

      {/* Right Column: Structured Project Hierarchy */}
      <div className="min-w-0">
        <h3 className="text-[1.35rem] text-ink leading-snug mb-1.5">{project.title}</h3>

        <p className="text-[0.96rem] leading-[1.6] mb-2.5">{project.summary}</p>

        <p className="font-mono text-[12px] text-soft mb-3">{project.stack.join(' / ')}</p>

        <p className="mb-0">
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-[0.95rem] font-medium text-ink no-underline hover:underline hover:underline-offset-4"
          >
            <img
              src={SITE.links.githubIconUrl}
              alt=""
              className="w-[15px] h-[15px] object-contain"
            />
            <span>View source</span>
          </a>
        </p>
      </div>
    </article>
  )
}
