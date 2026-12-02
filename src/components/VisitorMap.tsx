import { useEffect, useRef, useState } from 'react'

const MAP_SCRIPT_SRC =
  'https://mapmyvisitors.com/map.js?cl=080808&w=280&t=n&d=1X-8mywHFPnvu6bGUSU8vWZspq20CcqKmzh7U2w5W5o&co=ffffff&cmo=3acc3a&cmn=ff5353&ct=526071'

const LOAD_TIMEOUT_MS = 5000

type MapStatus = 'loading' | 'ready' | 'unavailable'

export function VisitorMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<MapStatus>('loading')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let settled = false
    container.innerHTML = ''
    document.getElementById('mapmyvisitors')?.remove()

    const observer = new MutationObserver(() => {
      const hasRenderedWidget = Array.from(container.children).some(
        (child) => child.tagName !== 'SCRIPT',
      )
      if (hasRenderedWidget) {
        settled = true
        setStatus('ready')
        observer.disconnect()
      }
    })

    observer.observe(container, { childList: true, subtree: true })

    const timeoutId = window.setTimeout(() => {
      if (!settled) {
        settled = true
        setStatus('unavailable')
        observer.disconnect()
      }
    }, LOAD_TIMEOUT_MS)

    const script = document.createElement('script')
    script.id = 'mapmyvisitors'
    script.type = 'text/javascript'
    script.async = true
    script.src = MAP_SCRIPT_SRC
    script.onerror = () => {
      if (!settled) {
        settled = true
        setStatus('unavailable')
        observer.disconnect()
      }
    }
    container.appendChild(script)

    return () => {
      window.clearTimeout(timeoutId)
      observer.disconnect()
      container.innerHTML = ''
    }
  }, [])

  if (status === 'unavailable') {
    return null
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Visitor map"
      className={
        status === 'ready'
          ? 'flex min-h-[156px] w-[296px] max-w-full items-center justify-center overflow-hidden rounded-strip border border-line bg-panel p-2'
          : 'sr-only'
      }
    />
  )
}
