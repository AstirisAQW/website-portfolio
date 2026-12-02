import { useEffect, useRef, useState } from 'react'
import type { Project } from '../types'
import { setScrollLocked } from '../utils/scroll'
import { ExternalLinkIcon, GitHubIcon } from './ui/Icons'
import { LinkButton } from './ui/LinkButton'

interface ProjectItemProps {
  project: Project
}

export function ProjectItem({ project }: ProjectItemProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const backdropPointerDownRef = useRef(false)
  const [imageFailed, setImageFailed] = useState(false)
  const dialogTitleId = `project-dialog-title-${project.id}`
  const hasImage = Boolean(project.image && !imageFailed)
  const primaryHref = project.demoUrl ?? project.sourceUrl

  useEffect(() => () => setScrollLocked(false), [])

  const openLightbox = () => {
    setScrollLocked(true)
    dialogRef.current?.showModal()
  }

  const closeLightbox = () => {
    dialogRef.current?.close()
    setScrollLocked(false)
  }

  return (
    <article className="grid grid-cols-1 desk:grid-cols-[360px_1fr] gap-6 desk:gap-10 items-start border-t border-line py-9 first:border-t-0 first:pt-2 last:pb-0">
      {hasImage && project.image ? (
        <button
          type="button"
          onClick={openLightbox}
          aria-label={`Inspect ${project.title} screenshot`}
          title={`Click to enlarge ${project.title} screenshot`}
          className="group/thumb relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-thumb border border-line bg-card p-0 text-left text-soft transition-colors hover:border-ink"
        >
          <img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="block h-full w-full object-cover object-top"
          />
          <span className="pointer-events-none absolute right-2 bottom-2 rounded-btn border border-line bg-panel/95 px-2 py-0.5 font-display text-[0.74rem] font-medium text-ink opacity-90 transition-opacity desk:opacity-0 desk:group-hover/thumb:opacity-100 desk:group-focus-visible/thumb:opacity-100">
            Enlarge
          </span>
        </button>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full flex-col justify-between rounded-thumb border border-line bg-card p-4 font-display select-none"
        >
          <span className="text-[0.95rem] font-semibold text-ink">{project.title}</span>
          <span className="truncate text-[0.8rem] text-soft">{project.stack.join(' · ')}</span>
        </div>
      )}

      <div className="min-w-0">
        <h3 className="text-[1.45rem] text-ink leading-snug mb-2">
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink no-underline transition-colors hover:text-accent hover:underline"
            >
              {project.title}
            </a>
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

        {(project.demoUrl || project.sourceUrl) && (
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
        )}
      </div>

      {hasImage && project.image && (
        <dialog
          ref={dialogRef}
          aria-labelledby={dialogTitleId}
          onClose={() => setScrollLocked(false)}
          onPointerDown={(e) => {
            backdropPointerDownRef.current = e.target === e.currentTarget
          }}
          onClick={(e) => {
            const shouldClose = backdropPointerDownRef.current && e.target === e.currentTarget
            backdropPointerDownRef.current = false
            if (shouldClose) {
              closeLightbox()
            }
          }}
          className="m-auto w-fit max-w-[min(92vw,920px)] rounded-strip border border-line bg-panel p-0 text-body backdrop:bg-ink/60"
        >
          <div className="p-4 desk:p-6">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h4
                id={dialogTitleId}
                className="font-display text-[1.15rem] font-medium text-ink m-0"
              >
                {project.title}
              </h4>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-btn border border-line bg-panel px-4 py-1 font-display text-[0.88rem] font-medium text-ink transition-colors hover:border-ink"
              >
                Close
              </button>
            </div>
            <div className="overflow-hidden rounded-thumb border border-line bg-card">
              <img
                src={project.image.src}
                alt={project.image.alt}
                className="block max-h-[75vh] w-auto max-w-full h-auto object-contain mx-auto"
              />
            </div>
            <p className="mt-3 mb-0 text-[0.9rem] text-soft">{project.image.alt}</p>
          </div>
        </dialog>
      )}
    </article>
  )
}
