import { useRef } from 'react'
import { useFrameStatus } from '../../hooks/useFrameStatus'
import { useHasComeNear } from '../../hooks/useHasComeNear'
import { asset } from '../../utils/asset'

const VISIBLE_CLASSES =
  'flex min-h-[152px] w-full items-center justify-center overflow-hidden rounded-strip border border-line bg-panel p-2 opacity-100 transition-opacity duration-300'
const LOADING_CLASSES = 'pointer-events-none h-0 w-full overflow-hidden opacity-0'

export function VisitorMap() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const shouldLoad = useHasComeNear(wrapperRef, '250px')
  const status = useFrameStatus(frameRef, shouldLoad)
  const isReady = status === 'ready'

  if (status === 'unavailable') return null

  return (
    <div ref={wrapperRef} className="w-[288px] max-w-full">
      <div
        aria-hidden={isReady ? undefined : true}
        className={isReady ? VISIBLE_CLASSES : LOADING_CLASSES}
      >
        {shouldLoad && (
          <iframe
            ref={frameRef}
            title="Visitor map"
            sandbox="allow-scripts"
            src={asset('visitor-map.html')}
            tabIndex={-1}
            className="block h-[130px] w-[264px] max-w-full border-0"
          />
        )}
      </div>
    </div>
  )
}
