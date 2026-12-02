export const MQ_NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)'
export const MQ_REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
export const MQ_DESKTOP = '(min-width: 860px)'
export const MQ_FINE_POINTER = '(pointer: fine)'

const SCROLL_OFFSET = -16
const SCROLL_OFFSET_MOBILE = -64

export function setScrollLocked(locked: boolean): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('scroll-locked', locked)
  }
}

export function scrollToSection(id: string, offset?: number): void {
  const selector = id.startsWith('#') ? id : `#${id}`
  const resolvedOffset =
    offset ??
    (typeof window !== 'undefined' && !window.matchMedia(MQ_DESKTOP).matches
      ? SCROLL_OFFSET_MOBILE
      : SCROLL_OFFSET)

  if (typeof window !== 'undefined') {
    window.history.pushState(null, '', selector)
  }

  if (typeof document === 'undefined' || typeof window === 'undefined') return

  const targetEl = document.querySelector<HTMLElement>(selector)
  if (!targetEl) return

  const top = targetEl.getBoundingClientRect().top + window.scrollY + resolvedOffset
  const isReducedMotion = window.matchMedia(MQ_REDUCED_MOTION).matches
  window.scrollTo({ top, behavior: isReducedMotion ? 'auto' : 'smooth' })

  if (!targetEl.hasAttribute('tabindex')) {
    targetEl.setAttribute('tabindex', '-1')
  }
  targetEl.focus({ preventScroll: true })
}
