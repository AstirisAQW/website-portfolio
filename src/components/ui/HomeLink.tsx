import type { ReactNode } from 'react'
import { SITE } from '../../content/site'
import { SectionLink } from './SectionLink'

interface HomeLinkProps {
  className: string
  starClassName: string
  children: ReactNode
}

export function HomeLink({ className, starClassName, children }: HomeLinkProps) {
  return (
    <SectionLink
      to="top"
      className={`inline-flex items-center gap-2 font-display font-semibold tracking-[-0.01em] text-ink no-underline transition-colors hover:text-accent ${className}`}
    >
      <img
        src={SITE.images.star}
        alt=""
        className={`${starClassName} object-contain block select-none`}
      />
      {children}
    </SectionLink>
  )
}
