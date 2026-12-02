import { type RefObject, useRef } from 'react'
import { SITE } from '../../content/site'
import { usePointerDrift } from '../../hooks/useMotionEffects'

interface PortraitFrameProps {
  headerRef: RefObject<HTMLElement | null>
}

export function PortraitFrame({ headerRef }: PortraitFrameProps) {
  const cutoutRef = useRef<HTMLImageElement>(null)
  const archRef = useRef<HTMLDivElement>(null)

  usePointerDrift(headerRef, cutoutRef, archRef)

  return (
    <div className="relative w-[240px] desk:w-portrait aspect-[1414/1700]">
      <div className="hero-portrait-wipe relative h-full w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 w-[380px] h-[380px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-sand)_80%,transparent)_0%,transparent_70%)] blur-[10px]"
        />
        <div
          ref={archRef}
          aria-hidden="true"
          className="absolute left-[4%] right-[4%] bottom-0 h-[80%] bg-sand rounded-t-full transition-transform duration-500 ease-out will-change-transform"
        />
        <img
          ref={cutoutRef}
          src={SITE.images.portrait.src}
          alt={SITE.images.portrait.alt}
          className="absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 ease-out will-change-transform"
        />
      </div>
    </div>
  )
}
