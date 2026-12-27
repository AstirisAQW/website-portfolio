import { useRef, useState } from 'react'
import type { Project } from '../../types'
import { ProjectDetails } from './ProjectDetails'
import { ProjectLightbox } from './ProjectLightbox'
import { ProjectPlaceholder } from './ProjectPlaceholder'
import { ProjectThumbnail } from './ProjectThumbnail'

interface ProjectItemProps {
  project: Project
}

export function ProjectItem({ project }: ProjectItemProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [imageFailed, setImageFailed] = useState(false)
  const image = imageFailed ? undefined : project.image

  return (
    <article className="grid grid-cols-1 desk:grid-cols-[360px_1fr] gap-6 desk:gap-10 items-start border-t border-line py-9 first:border-t-0 first:pt-2 last:pb-0">
      {image ? (
        <ProjectThumbnail
          title={project.title}
          image={image}
          onEnlarge={() => dialogRef.current?.showModal()}
          onImageError={() => setImageFailed(true)}
        />
      ) : (
        <ProjectPlaceholder project={project} />
      )}
      <ProjectDetails project={project} />
      {image && <ProjectLightbox dialogRef={dialogRef} title={project.title} image={image} />}
    </article>
  )
}
