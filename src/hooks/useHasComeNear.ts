import { type RefObject, useEffect, useState } from 'react'

export function useHasComeNear(ref: RefObject<HTMLElement | null>, margin: string): boolean {
  const [hasComeNear, setHasComeNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (hasComeNear || !element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setHasComeNear(true)
      },
      { rootMargin: margin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin, hasComeNear])

  return hasComeNear
}
