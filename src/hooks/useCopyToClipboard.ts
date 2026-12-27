import { useEffect, useRef, useState } from 'react'

const RESULT_MESSAGE_MS = 2000

type CopyStatus = 'idle' | 'copied' | 'failed'

export function useCopyToClipboard(text: string) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const resetTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimerRef.current), [])

  const showResult = (result: CopyStatus) => {
    window.clearTimeout(resetTimerRef.current)
    setStatus(result)
    resetTimerRef.current = window.setTimeout(() => setStatus('idle'), RESULT_MESSAGE_MS)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      showResult('copied')
    } catch {
      showResult('failed')
    }
  }

  return { status, copy }
}
