import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import {
  DURATION_LENIS,
  DURATION_SCROLL,
  MQ_DESKTOP,
  MQ_REDUCED_MOTION,
  SCROLL_OFFSET,
  SCROLL_OFFSET_MOBILE,
} from './constants'

let lenisInstance: Lenis | null = null

const easeOutExpo = (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t))

const tickerCallback = (time: number) => {
  lenisInstance?.raf(time * 1000)
}

const refreshScroll = () => {
  ScrollTrigger.refresh()
}

export function useSmoothScroll(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const isReducedMotion = window.matchMedia(MQ_REDUCED_MOTION).matches

    if (!isReducedMotion && !lenisInstance) {
      const lenis = new Lenis({
        duration: DURATION_LENIS,
        easing: easeOutExpo,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.8,
      })

      lenisInstance = lenis
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
    }

    window.addEventListener('load', refreshScroll)
    document.fonts?.ready.then(refreshScroll)

    return () => {
      window.removeEventListener('load', refreshScroll)
      gsap.ticker.remove(tickerCallback)
      gsap.ticker.lagSmoothing(500, 33)
      if (lenisInstance) {
        lenisInstance.destroy()
        lenisInstance = null
      }
    }
  }, [])
}

export function setScrollLocked(locked: boolean): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('lenis-stopped', locked)
  }
  if (lenisInstance) {
    if (locked) {
      lenisInstance.stop()
    } else {
      lenisInstance.start()
    }
  }
}

export function scrollToSection(id: string, offset?: number): void {
  const selector = id.startsWith('#') ? id : `#${id}`
  const resolvedOffset =
    offset ??
    (typeof window !== 'undefined' && !window.matchMedia(MQ_DESKTOP).matches
      ? SCROLL_OFFSET_MOBILE
      : SCROLL_OFFSET)

  if (typeof window !== 'undefined') {
    window.history.pushState(null, '', selector)
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(selector, {
      offset: resolvedOffset,
      duration: DURATION_SCROLL,
      easing: easeOutExpo,
    })
  } else if (typeof window !== 'undefined') {
    const el = document.querySelector(selector)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY + resolvedOffset
      const isReducedMotion = window.matchMedia(MQ_REDUCED_MOTION).matches
      window.scrollTo({ top, behavior: isReducedMotion ? 'auto' : 'smooth' })
    }
  }

  if (typeof document !== 'undefined') {
    const targetEl = document.querySelector<HTMLElement>(selector)
    if (targetEl) {
      if (!targetEl.hasAttribute('tabindex')) {
        targetEl.setAttribute('tabindex', '-1')
      }
      targetEl.focus({ preventScroll: true })
    }
  }
}
