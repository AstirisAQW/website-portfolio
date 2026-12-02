import type { CSSProperties, MouseEventHandler, ReactNode } from 'react'

export type LinkButtonVariant = 'primary' | 'outline' | 'icon'

interface LinkButtonProps {
  variant: LinkButtonVariant
  href: string
  children: ReactNode
  external?: boolean
  download?: string
  ariaLabel?: string
  title?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  className?: string
  style?: CSSProperties
}

const VARIANT_CLASSES: Record<LinkButtonVariant, string> = {
  primary:
    'inline-flex items-center gap-[0.6rem] py-[0.65rem] px-5 border border-accent rounded-btn font-display font-medium text-[0.95rem] bg-accent text-panel hover:bg-accent-hover hover:border-accent-hover transition-colors no-underline',
  outline:
    'inline-flex items-center gap-[0.6rem] py-[0.65rem] px-5 border border-line rounded-btn font-display font-medium text-[0.95rem] bg-panel text-ink hover:border-ink transition-colors no-underline',
  icon: 'w-[44px] h-[44px] inline-flex items-center justify-center bg-panel border border-line rounded-btn text-ink hover:border-ink transition-colors',
}

export function LinkButton({
  variant,
  href,
  children,
  external,
  download,
  ariaLabel,
  title,
  onClick,
  className,
  style,
}: LinkButtonProps) {
  const baseClasses = VARIANT_CLASSES[variant]
  const classes = className ? `${baseClasses} ${className}` : baseClasses

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      className={classes}
      style={style}
    >
      {children}
    </a>
  )
}
