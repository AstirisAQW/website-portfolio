import { useRef } from 'react'
import { SITE } from '../content/site'
import { useTextureParallax } from '../hooks/useTextureParallax'

export function BackgroundTexture() {
  const bgTextureRef = useRef<HTMLDivElement>(null)

  useTextureParallax(bgTextureRef)

  return (
    <div
      ref={bgTextureRef}
      aria-hidden="true"
      style={{ backgroundImage: `url("${SITE.images.texture}")` }}
      className="pointer-events-none fixed inset-x-0 -inset-y-[10vh] -z-10 bg-ground bg-cover bg-top bg-no-repeat will-change-transform"
    />
  )
}
