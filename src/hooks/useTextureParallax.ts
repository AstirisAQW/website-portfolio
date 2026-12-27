import { type RefObject, useEffect } from 'react'
import { MQ_NO_REDUCED_MOTION, runWhileMatches } from '../utils/media'
import { trackViewport } from '../utils/viewport'

const MAX_SHIFT_PERCENT = -6

function getScrollProgress(): number {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  if (maxScroll <= 0) return 0
  return Math.min(1, Math.max(0, window.scrollY / maxScroll))
}

function shiftWithScroll(texture: HTMLElement): () => void {
  const stopTracking = trackViewport(() => {
    texture.style.transform = `translate3d(0, ${MAX_SHIFT_PERCENT * getScrollProgress()}%, 0)`
  })

  return () => {
    stopTracking()
    texture.style.transform = ''
  }
}

export function useTextureParallax(textureRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const texture = textureRef.current
    if (!texture) return
    return runWhileMatches(MQ_NO_REDUCED_MOTION, () => shiftWithScroll(texture))
  }, [textureRef])
}
