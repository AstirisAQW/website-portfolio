import type { CSSProperties } from 'react'

const STAGGER_SECONDS = 0.04

export function staggerDelay(startSeconds: number, index: number): CSSProperties {
  return { '--anim-delay': `${startSeconds + index * STAGGER_SECONDS}s` } as CSSProperties
}
