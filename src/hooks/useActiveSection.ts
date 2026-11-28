import { useEffect, useState } from 'react'
import type { SectionId } from '../types/section'

const OBSERVER_ROOT_MARGIN = '-40% 0px -55% 0px'
const PAGE_END_THRESHOLD_PX = 2

function isAtPageEnd(): boolean {
  return (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - PAGE_END_THRESHOLD_PX
  )
}

/** Returns the id of the section crossing a thin band near the middle of the viewport. */
export function useActiveSection(ids: readonly SectionId[]): SectionId {
  const [active, setActive] = useState<SectionId>(ids[0] ?? 'about')

  useEffect(() => {
    const lastId = ids[ids.length - 1] ?? 'resume'
    let latestIntersecting: SectionId = ids[0] ?? 'about'
    let framePending = false

    const updateActive = () => {
      framePending = false
      const next = latestIntersecting === lastId || isAtPageEnd() ? lastId : latestIntersecting
      setActive((prev) => (prev === next ? prev : next))
    }

    const handleScroll = () => {
      if (framePending) return
      framePending = true
      window.requestAnimationFrame(updateActive)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            latestIntersecting = entry.target.id as SectionId
          }
        }
        updateActive()
      },
      { rootMargin: OBSERVER_ROOT_MARGIN },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [ids])

  return active
}
