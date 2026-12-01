import { useRef } from 'react'
import { setScrollLocked } from '../motion/smoothScroll'
import type { Project } from '../types/project'
import { ExternalLinkIcon, GitHubIcon } from './ui/Icons'

interface ProjectItemProps {
  project: Project
}

export function ProjectItem({ project }: ProjectItemProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const dialogTitleId = `project-dialog-title-${project.id}`

  const openLightbox = () => {
    setScrollLocked(true)
    dialogRef.current?.showModal()
  }

  const closeLightbox = () => {
    dialogRef.current?.close()
    setScrollLocked(false)
  }

  return (
    <article className="grid grid-cols-1 desk:grid-cols-[200px_1fr] gap-5 desk:gap-6 items-start border-t border-line py-8 first:border-t-0 first:pt-2 last:pb-0">
      {/* Left Column: Click-to-Enlarge Visual Thumbnail (or typographic tile when no screenshot exists) */}
      {project.image ? (
        <>
          <button
            type="button"
            onClick={openLightbox}
            aria-label={`Inspect ${project.title} screenshot`}
            title={`Click to enlarge ${project.title} screenshot`}
            className="project-image-frame group/thumb relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-thumb border border-line bg-card p-0 text-left text-soft transition-colors hover:border-ink"
          >
            <img
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-top"
            />
            <span className="pointer-events-none absolute right-1.5 bottom-1.5 rounded-btn border border-line bg-panel/95 px-1.5 py-0.5 font-display text-[0.72rem] font-medium text-ink opacity-90 transition-opacity desk:opacity-0 desk:group-hover/thumb:opacity-100 desk:group-focus-visible/thumb:opacity-100">
              Enlarge
            </span>
          </button>

          <dialog
            ref={dialogRef}
            data-lenis-prevent
            aria-labelledby={dialogTitleId}
            onClose={() => setScrollLocked(false)}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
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
                  className="cursor-pointer rounded-btn border border-line bg-panel px-3 py-1 font-display text-[0.88rem] font-medium text-ink transition-colors hover:border-ink"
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
        </>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full flex-col justify-between rounded-thumb border border-line bg-card p-3.5 font-mono text-[0.72rem] text-soft select-none"
        >
          <span className="text-accent font-semibold">~/projects/{project.id}</span>
          <span className="truncate text-[0.72rem] text-soft">{project.stack.join(' · ')}</span>
        </div>
      )}

      {/* Right Column: Structured Project Hierarchy */}
      <div className="min-w-0">
        <h3 className="text-[1.35rem] text-ink leading-snug mb-1.5">
          {project.image ? (
            <button
              type="button"
              onClick={openLightbox}
              className="cursor-pointer border-0 bg-transparent p-0 text-left font-inherit text-inherit transition-colors hover:text-accent"
            >
              {project.title}
            </button>
          ) : (
            <a
              href={project.demoUrl ?? project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink no-underline transition-colors hover:text-accent hover:underline"
            >
              {project.title}
            </a>
          )}
        </h3>

        <p className="text-[0.96rem] leading-[1.6] mb-2.5">{project.summary}</p>

        <p className="font-display text-[0.84rem] text-soft mb-2.5">{project.stack.join(' · ')}</p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1.5 font-display text-[0.95rem] font-medium text-ink no-underline transition-colors hover:text-accent hover:underline"
          >
            <GitHubIcon />
            <span>View source</span>
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1.5 font-display text-[0.95rem] font-medium text-accent no-underline hover:underline"
            >
              <ExternalLinkIcon />
              <span>Live demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
