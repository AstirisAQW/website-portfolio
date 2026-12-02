import type { CSSProperties, MouseEventHandler, ReactNode } from 'react'

export type LinkButtonVariant = 'primary' | 'outline' | 'icon'
export type LinkButtonSize = 'md' | 'sm'

interface LinkButtonProps {
  variant: LinkButtonVariant
  size?: LinkButtonSize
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

const SIZE_CLASSES: Record<LinkButtonSize, string> = {
  md: 'py-[0.65rem] px-5 text-[0.95rem]',
  sm: 'py-[0.5rem] px-4 text-[0.88rem]',
}

const VARIANT_CLASSES: Record<LinkButtonVariant, string> = {
  primary:
    'inline-flex items-center gap-[0.6rem] border border-accent rounded-btn font-display font-medium bg-accent text-panel hover:bg-accent-hover hover:border-accent-hover transition-colors no-underline',
  outline:
    'inline-flex items-center gap-[0.6rem] border border-line rounded-btn font-display font-medium bg-panel text-ink hover:border-ink transition-colors no-underline',
  icon: 'w-[44px] h-[44px] inline-flex items-center justify-center bg-panel border border-line rounded-btn text-ink hover:border-ink transition-colors',
}

export function LinkButton({
  variant,
  size = 'md',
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
  const baseClasses =
    variant === 'icon' ? VARIANT_CLASSES.icon : `${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]}`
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
