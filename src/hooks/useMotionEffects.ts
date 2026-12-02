import { type RefObject, useEffect } from 'react'
import { MQ_FINE_POINTER, MQ_NO_REDUCED_MOTION } from '../utils/scroll'

const CUTOUT_DRIFT_PX = 6
const ARCH_DRIFT_PX = -3

function getScrollProgress(): number {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  if (maxScroll <= 0) return 0
  return Math.min(1, Math.max(0, window.scrollY / maxScroll))
}

function bindScrollProgress(
  query: string,
  apply: (progress: number) => void,
  reset: () => void,
): () => void {
  const mql = window.matchMedia(query)
  let frameId: number | null = null

  const update = () => {
    frameId = null
    if (!mql.matches) return
    apply(getScrollProgress())
  }

  const onScroll = () => {
    if (frameId !== null) return
    frameId = window.requestAnimationFrame(update)
  }

  const onMediaChange = () => {
    if (mql.matches) {
      apply(getScrollProgress())
    } else {
      reset()
    }
  }

  onMediaChange()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  mql.addEventListener('change', onMediaChange)

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    mql.removeEventListener('change', onMediaChange)
    if (frameId !== null) window.cancelAnimationFrame(frameId)
    reset()
  }
}

export function useScrollReveals(scope: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = scope.current
    if (!root) return

    const mql = window.matchMedia(MQ_NO_REDUCED_MOTION)
    let observer: IntersectionObserver | null = null

    const stopObserver = () => {
      observer?.disconnect()
      observer = null
    }

    const startObserver = () => {
      stopObserver()
      const targets = root.querySelectorAll<HTMLElement>('.reveal')
      if (!targets.length) return

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-revealed', 'true')
              observer?.unobserve(entry.target)
            }
          }
        },
        { rootMargin: '0px 0px -10% 0px' },
      )

      for (const el of targets) {
        if (el.getAttribute('data-revealed') !== 'true') {
          observer.observe(el)
        }
      }
    }

    const handleMediaChange = () => {
      if (mql.matches) {
        startObserver()
      } else {
        stopObserver()
      }
    }

    handleMediaChange()
    mql.addEventListener('change', handleMediaChange)

    return () => {
      stopObserver()
      mql.removeEventListener('change', handleMediaChange)
    }
  }, [scope])
}

export function useTextureParallax(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    return bindScrollProgress(
      MQ_NO_REDUCED_MOTION,
      (progress) => {
        el.style.transform = `translate3d(0, ${-6 * progress}%, 0)`
      },
      () => {
        el.style.transform = ''
      },
    )
  }, [ref])
}

export function usePointerDrift(
  headerRef: RefObject<HTMLElement | null>,
  cutoutRef: RefObject<HTMLElement | null>,
  archRef: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const headerEl = headerRef.current
    const cutoutEl = cutoutRef.current
    const archEl = archRef.current
    if (!headerEl || !cutoutEl || !archEl) return

    const mql = window.matchMedia(`${MQ_NO_REDUCED_MOTION} and ${MQ_FINE_POINTER}`)
    let frameId: number | null = null
    let pendingNx = 0

    const applyDrift = () => {
      frameId = null
      cutoutEl.style.transform = `translate3d(${pendingNx * CUTOUT_DRIFT_PX}px, 0, 0)`
      archEl.style.transform = `translate3d(${pendingNx * ARCH_DRIFT_PX}px, 0, 0)`
    }

    const scheduleDrift = (nx: number) => {
      pendingNx = nx
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(applyDrift)
    }

    const reset = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
        frameId = null
      }
      cutoutEl.style.transform = ''
      archEl.style.transform = ''
    }

    const handleMove = (e: MouseEvent) => {
      if (!mql.matches) return
      const r = headerEl.getBoundingClientRect()
      if (r.width === 0) return
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      scheduleDrift(nx)
    }

    const handleLeave = () => scheduleDrift(0)

    headerEl.addEventListener('mousemove', handleMove)
    headerEl.addEventListener('mouseleave', handleLeave)
    mql.addEventListener('change', reset)

    return () => {
      headerEl.removeEventListener('mousemove', handleMove)
      headerEl.removeEventListener('mouseleave', handleLeave)
      mql.removeEventListener('change', reset)
      reset()
    }
  }, [headerRef, cutoutRef, archRef])
}
