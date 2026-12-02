export const MQ_NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)'
export const MQ_REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
export const MQ_DESKTOP = '(min-width: 860px)'
export const MQ_FINE_POINTER = '(pointer: fine)'

const SCROLL_OFFSET = -68

export function setScrollLocked(locked: boolean): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('scroll-locked', locked)
  }
}

export function scrollToSection(id: string, offset: number = SCROLL_OFFSET): void {
  const selector = id.startsWith('#') ? id : `#${id}`

  if (typeof window !== 'undefined') {
    if (selector === '#top') {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`,
        )
      }
    } else if (window.location.hash !== selector) {
      window.history.pushState(null, '', selector)
    }
  }

  if (typeof document === 'undefined' || typeof window === 'undefined') return

  const targetEl = document.querySelector<HTMLElement>(selector)
  if (!targetEl) return

  const top =
    selector === '#top' ? 0 : targetEl.getBoundingClientRect().top + window.scrollY + offset
  const isReducedMotion = window.matchMedia(MQ_REDUCED_MOTION).matches
  window.scrollTo({ top, behavior: isReducedMotion ? 'auto' : 'smooth' })

  if (!targetEl.hasAttribute('tabindex')) {
    targetEl.setAttribute('tabindex', '-1')
  }
  targetEl.focus({ preventScroll: true })
}
