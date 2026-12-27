import { useEffect, useState } from 'react'
import type { SectionId } from '../types'
import { trackViewport } from '../utils/viewport'

const PAGE_END_THRESHOLD_PX = 2
const ACTIVATION_VIEWPORT_RATIO = 0.35
const MAX_ACTIVATION_LINE_PX = 240

function isAtPageEnd(): boolean {
  return (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - PAGE_END_THRESHOLD_PX
  )
}

function resolveActiveSection(ids: readonly SectionId[]): SectionId | null {
  if (ids.length === 0) return null
  if (isAtPageEnd()) return ids[ids.length - 1] ?? null

  const activationLine = Math.min(
    window.innerHeight * ACTIVATION_VIEWPORT_RATIO,
    MAX_ACTIVATION_LINE_PX,
  )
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

  useEffect(() => trackViewport(() => setActive(resolveActiveSection(ids))), [ids])

  return active
}
