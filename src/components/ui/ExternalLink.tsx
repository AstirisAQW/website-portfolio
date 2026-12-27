import type { ComponentProps } from 'react'

const NEW_TAB_NOTICE = ' (opens in new tab)'

type ExternalLinkProps = Omit<ComponentProps<'a'>, 'target' | 'rel'>

export function ExternalLink({
  'aria-label': ariaLabel,
  children,
  ...linkProps
}: ExternalLinkProps) {
  return (
    <a
      {...linkProps}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel && `${ariaLabel}${NEW_TAB_NOTICE}`}
    >
      {children}
      {!ariaLabel && <span className="sr-only">{NEW_TAB_NOTICE}</span>}
    </a>
  )
}
