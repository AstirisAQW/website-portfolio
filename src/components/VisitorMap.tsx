import { useEffect, useRef, useState } from 'react'

const MAP_SCRIPT_SRC =
  'https://mapmyvisitors.com/map.js?cl=d6d3cb&w=264&t=n&d=1X-8mywHFPnvu6bGUSU8vWZspq20CcqKmzh7U2w5W5o&co=ffffff&cmo=475569&cmn=a8322a&ct=526071'

const LOAD_TIMEOUT_MS = 5000

type MapStatus = 'loading' | 'ready' | 'unavailable'

export function VisitorMap() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(() => typeof IntersectionObserver === 'undefined')
  const [status, setStatus] = useState<MapStatus>('loading')

  useEffect(() => {
    if (shouldLoad) return
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' },
    )

    observer.observe(wrapper)
    return () => observer.disconnect()
  }, [shouldLoad])

  useEffect(() => {
    if (!shouldLoad) return
    const container = containerRef.current
    if (!container) return

    let settled = false
    let cleanupImg: (() => void) | null = null
    container.innerHTML = ''
    document.getElementById('mapmyvisitors')?.remove()

    const finish = (next: MapStatus) => {
      if (settled) return
      settled = true
      observer.disconnect()
      window.clearTimeout(timeoutId)
      setStatus(next)
    }

    const observer = new MutationObserver(() => {
      const visualEl = container.querySelector('img, svg, canvas, iframe')
      if (!visualEl) return

      observer.disconnect()

      if (visualEl instanceof HTMLImageElement) {
        if (visualEl.complete) {
          finish(visualEl.naturalWidth > 0 ? 'ready' : 'unavailable')
          return
        }
        const onLoad = () => finish('ready')
        const onError = () => finish('unavailable')
        visualEl.addEventListener('load', onLoad, { once: true })
        visualEl.addEventListener('error', onError, { once: true })
        cleanupImg = () => {
          visualEl.removeEventListener('load', onLoad)
          visualEl.removeEventListener('error', onError)
        }
        return
      }

      finish('ready')
    })

    observer.observe(container, { childList: true, subtree: true })

    const timeoutId = window.setTimeout(() => {
      finish('unavailable')
    }, LOAD_TIMEOUT_MS)

    const script = document.createElement('script')
    script.id = 'mapmyvisitors'
    script.type = 'text/javascript'
    script.async = true
    script.src = MAP_SCRIPT_SRC
    script.onerror = () => finish('unavailable')
    container.appendChild(script)

    return () => {
      settled = true
      window.clearTimeout(timeoutId)
      observer.disconnect()
      cleanupImg?.()
      container.innerHTML = ''
    }
  }, [shouldLoad])

  if (status === 'unavailable') {
    return null
  }

  return (
    <div ref={wrapperRef} className="w-[288px] max-w-full">
      <div
        ref={containerRef}
        role={status === 'ready' ? 'region' : undefined}
        aria-label={status === 'ready' ? 'Visitor map' : undefined}
        aria-hidden={status !== 'ready' ? true : undefined}
        className={
          status === 'ready'
            ? 'flex min-h-[152px] w-full items-center justify-center overflow-hidden rounded-strip border border-line bg-panel p-2 opacity-100 transition-opacity duration-300 [&_canvas]:max-w-full [&_img]:h-auto [&_img]:max-w-full [&_svg]:max-w-full'
            : 'pointer-events-none h-0 w-full overflow-hidden opacity-0'
        }
      />
    </div>
  )
}
