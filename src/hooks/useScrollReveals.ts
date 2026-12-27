import { type RefObject, useEffect } from 'react'
import { MQ_NO_REDUCED_MOTION, runWhileMatches } from '../utils/media'

function revealOnScroll(root: HTMLElement): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.setAttribute('data-revealed', 'true')
        observer.unobserve(target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )

  for (const element of root.querySelectorAll('.reveal:not([data-revealed])')) {
    observer.observe(element)
  }

  return () => observer.disconnect()
}

export function useScrollReveals(rootRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    return runWhileMatches(MQ_NO_REDUCED_MOTION, () => revealOnScroll(root))
  }, [rootRef])
}
