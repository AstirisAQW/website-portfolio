import type { SectionId } from '../types'
import { MQ_NO_REDUCED_MOTION } from './media'

export function scrollToSection(id: SectionId | 'top'): void {
  const isTop = id === 'top'
  const { hash, pathname, search } = window.location

  if (isTop) {
    if (hash) window.history.replaceState(null, '', `${pathname}${search}`)
  } else if (hash !== `#${id}`) {
    window.history.pushState(null, '', `#${id}`)
  }

  const target = document.getElementById(id)
  if (!target) return

  const allowsMotion = window.matchMedia(MQ_NO_REDUCED_MOTION).matches
  const behavior = allowsMotion ? 'smooth' : 'auto'
  if (isTop) window.scrollTo({ top: 0, behavior })
  else target.scrollIntoView({ behavior })

  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}
