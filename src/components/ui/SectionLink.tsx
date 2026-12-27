import type { ComponentProps } from 'react'
import type { SectionId } from '../../types'
import { scrollToSection } from '../../utils/scroll'

interface SectionLinkProps extends Omit<ComponentProps<'a'>, 'href' | 'onClick'> {
  to: SectionId | 'top'
}

export function SectionLink({ to, ...props }: SectionLinkProps) {
  return (
    <a
      {...props}
      href={`#${to}`}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        scrollToSection(to)
      }}
    />
  )
}
