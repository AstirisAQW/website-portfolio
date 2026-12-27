import { type RefObject, useEffect, useState } from 'react'

const LOAD_TIMEOUT_MS = 15000

type FrameStatus = 'loading' | 'ready' | 'unavailable'

export function useFrameStatus(
  frameRef: RefObject<HTMLIFrameElement | null>,
  isStarted: boolean,
): FrameStatus {
  const [status, setStatus] = useState<FrameStatus>('loading')

  useEffect(() => {
    if (!isStarted) return

    const timeoutId = window.setTimeout(() => setStatus('unavailable'), LOAD_TIMEOUT_MS)

    const receiveMessage = ({ source }: MessageEvent) => {
      if (source !== frameRef.current?.contentWindow) return
      window.clearTimeout(timeoutId)
      setStatus('ready')
    }

    window.addEventListener('message', receiveMessage)

    return () => {
      window.clearTimeout(timeoutId)
      window.removeEventListener('message', receiveMessage)
    }
  }, [frameRef, isStarted])

  return status
}
