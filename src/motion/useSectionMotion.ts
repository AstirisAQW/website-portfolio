import type { RefObject } from 'react'
import { DURATION_BASE, DURATION_DIVIDER, DURATION_SLOW, EASE_NONE, EASE_OUT } from './constants'
import { gsap } from './gsap'
import { useMotion } from './useMotion'

export function useScrollReveals(scope: RefObject<HTMLElement | null>): void {
  useMotion(scope, () => {
    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: DURATION_SLOW,
        ease: EASE_OUT,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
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
          ease: EASE_OUT,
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

export function useAboutListReveal(scope: RefObject<HTMLElement | null>): void {
  useMotion(scope, () => {
    const groups = gsap.utils.toArray<HTMLElement>('.logo-list-group')
    groups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('.logo-list-item')
      if (!items.length) return

      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: DURATION_BASE,
        stagger: 0.04,
        ease: EASE_OUT,
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
        },
      })
    })
  })
}

export function useProjectImageReveal(scope: RefObject<HTMLElement | null>): void {
  useMotion(scope, () => {
    const frames = gsap.utils.toArray<HTMLElement>('.project-image-frame')
    frames.forEach((frame) => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(12% 0% 12% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: DURATION_DIVIDER,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: frame,
            start: 'top 85%',
          },
        },
      )
    })
  })
}
