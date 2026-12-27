export const MQ_NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)'
export const MQ_MOTION_WITH_MOUSE = `${MQ_NO_REDUCED_MOTION} and (pointer: fine)`

export function getDesktopQuery(): string {
  const rootStyles = getComputedStyle(document.documentElement)
  return `(min-width: ${rootStyles.getPropertyValue('--breakpoint-desk')})`
}

export function runWhileMatches(query: string, start: () => () => void): () => void {
  const mediaQuery = window.matchMedia(query)
  let stop: (() => void) | null = null

  const restart = () => {
    stop?.()
    stop = mediaQuery.matches ? start() : null
  }

  restart()
  mediaQuery.addEventListener('change', restart)

  return () => {
    mediaQuery.removeEventListener('change', restart)
    stop?.()
  }
}
