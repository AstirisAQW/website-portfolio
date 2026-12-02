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
    <div className="relative w-[240px] desk:w-portrait aspect-[1414/1700] overflow-hidden">
      <div className="hero-portrait-wipe relative h-full w-full overflow-hidden">
        <div
          ref={archRef}
          aria-hidden="true"
          className="absolute left-[4%] right-[4%] bottom-0 h-[80%] bg-sand rounded-t-full transition-transform duration-500 ease-out"
        />
        <img
          ref={cutoutRef}
          src={SITE.images.portrait.src}
          alt={SITE.images.portrait.alt}
          width={566}
          height={800}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 ease-out"
        />
      </div>
    </div>
  )
}
