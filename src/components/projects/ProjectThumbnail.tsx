import type { ImageRef } from '../../types'

interface ProjectThumbnailProps {
  title: string
  image: ImageRef
  onEnlarge: () => void
  onImageError: () => void
}

export function ProjectThumbnail({ title, image, onEnlarge, onImageError }: ProjectThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onEnlarge}
      aria-label={`Inspect ${title} screenshot`}
      title={`Click to enlarge ${title} screenshot`}
      className="group/thumb relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-thumb border border-line bg-card p-0 text-left text-soft transition-colors hover:border-ink"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        onError={onImageError}
        className="block h-full w-full object-cover object-top"
      />
      <span className="pointer-events-none absolute right-2 bottom-2 rounded-btn border border-line bg-panel/95 px-2 py-0.5 font-display text-[0.74rem] font-medium text-ink opacity-90 transition-opacity desk:opacity-0 desk:group-hover/thumb:opacity-100 desk:group-focus-visible/thumb:opacity-100">
        Enlarge
      </span>
    </button>
  )
}
