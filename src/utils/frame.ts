interface FrameThrottled {
  (): void
  cancel: () => void
}

export function frameThrottle(callback: () => void): FrameThrottled {
  let frameId: number | null = null

  const schedule = () => {
    frameId ??= window.requestAnimationFrame(() => {
      frameId = null
      callback()
    })
  }

  schedule.cancel = () => {
    if (frameId !== null) window.cancelAnimationFrame(frameId)
    frameId = null
  }

  return schedule
}
