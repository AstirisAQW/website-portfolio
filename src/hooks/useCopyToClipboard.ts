import { useEffect, useRef, useState } from 'react'

const COPIED_MESSAGE_MS = 2000

export function useCopyToClipboard(text: string) {
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimerRef.current), [])

  const copy = async () => {
    window.clearTimeout(resetTimerRef.current)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      resetTimerRef.current = window.setTimeout(() => setCopied(false), COPIED_MESSAGE_MS)
    } catch {
      setCopied(false)
    }
  }

  return { copied, copy }
}
