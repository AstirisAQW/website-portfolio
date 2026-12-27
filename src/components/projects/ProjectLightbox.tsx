import { type MouseEvent, type PointerEvent, type RefObject, useId, useRef } from 'react'
import type { ImageRef } from '../../types'
import { Button } from '../ui/Button'

interface ProjectLightboxProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  title: string
  image: ImageRef
}

export function ProjectLightbox({ dialogRef, title, image }: ProjectLightboxProps) {
  const titleId = useId()
  const pressStartedOnBackdropRef = useRef(false)

  const close = () => dialogRef.current?.close()

  const rememberPressStart = (e: PointerEvent) => {
    pressStartedOnBackdropRef.current = e.target === e.currentTarget
  }

  const closeOnBackdropClick = (e: MouseEvent) => {
    if (pressStartedOnBackdropRef.current && e.target === e.currentTarget) close()
    pressStartedOnBackdropRef.current = false
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onPointerDown={rememberPressStart}
      onClick={closeOnBackdropClick}
      className="m-auto w-fit max-w-[min(92vw,920px)] rounded-strip border border-line bg-panel p-0 text-body backdrop:bg-ink/60"
    >
      <div className="p-4 desk:p-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h4 id={titleId} className="font-display text-[1.15rem] font-medium text-ink m-0">
            {title}
          </h4>
          <Button size="md" onClick={close}>
            Close
          </Button>
        </div>
        <div className="max-h-[65vh] overflow-auto rounded-thumb border border-line bg-card desk:max-h-none desk:overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="block h-auto w-[200vw] max-w-[1100px] object-contain mx-auto desk:max-h-[75vh] desk:w-auto desk:max-w-full"
          />
        </div>
        <p className="mt-3 mb-0 text-[0.9rem] text-soft">{image.alt}</p>
      </div>
    </dialog>
  )
}
