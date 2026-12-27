import { frameThrottle } from './frame'

export function trackViewport(update: () => void): () => void {
  const scheduleUpdate = frameThrottle(update)

  update()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })

  return () => {
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    scheduleUpdate.cancel()
  }
}
