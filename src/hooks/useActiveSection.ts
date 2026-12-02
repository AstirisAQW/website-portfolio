import { useEffect, useState } from 'react'
import type { SectionId } from '../types'

const PAGE_END_THRESHOLD_PX = 2

function isAtPageEnd(): boolean {
  return (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - PAGE_END_THRESHOLD_PX
  )
}

function resolveActiveSection(ids: readonly SectionId[]): SectionId | null {
  if (ids.length === 0) return null
  if (isAtPageEnd()) return ids[ids.length - 1] ?? null

  const activationLine = Math.min(window.innerHeight * 0.35, 240)
  let current: SectionId | null = null

  for (const id of ids) {
    const element = document.getElementById(id)
    if (!element) continue
    if (element.getBoundingClientRect().top <= activationLine) {
      current = id
    }
  }

  return current
}

export function useActiveSection(ids: readonly SectionId[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    let frameId: number | null = null

    const updateActive = () => {
      frameId = null
      const next = resolveActiveSection(ids)
      setActive((prev) => (prev === next ? prev : next))
    }

    const scheduleUpdate = () => {
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [ids])

  return active
}
