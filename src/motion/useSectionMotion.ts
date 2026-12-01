import type { RefObject } from 'react'
import { DURATION_DIVIDER, DURATION_FAST, EASE_EXPO, EASE_NONE } from './constants'
import { gsap } from './gsap'
import { useMotion } from './useMotion'

export function useScrollReveals(scope: RefObject<HTMLElement | null>): void {
  useMotion(scope, () => {
    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 12,
        duration: DURATION_FAST,
        ease: EASE_EXPO,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
        },
      })
    })

    gsap.utils.toArray<HTMLElement>('.section-divider').forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: DURATION_DIVIDER,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: line,
            start: 'top 90%',
          },
        },
      )
    })
  })
}

export function useTextureParallax(ref: RefObject<HTMLElement | null>): void {
  useMotion(ref, () => {
    if (!ref.current) return

    gsap.fromTo(
      ref.current,
      { yPercent: 0 },
      {
        yPercent: -6,
        ease: EASE_NONE,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      },
    )
  })
}

export function useSidebarStarMotion(scope: RefObject<HTMLElement | null>): void {
  useMotion(
    scope,
    () => {
      gsap.fromTo(
        '.sidebar-star',
        { rotation: 0 },
        {
          rotation: 90,
          ease: EASE_NONE,
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      )
    },
    { desktopOnly: true },
  )
}
