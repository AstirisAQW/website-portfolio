import type { ReactNode, Ref } from 'react'

interface BaseCardProps {
  id?: string
  className?: string
  children: ReactNode
}

interface HeaderCardProps extends BaseCardProps {
  as: 'header'
  ref?: Ref<HTMLElement>
}

interface DivCardProps extends BaseCardProps {
  as?: 'div'
  ref?: Ref<HTMLDivElement>
}

type CardProps = HeaderCardProps | DivCardProps

const BASE_CLASSES =
  'p-pad-sm desk:p-pad bg-panel border border-line rounded-panel-sm desk:rounded-panel'

export function Card({ as, id, className, ref, children }: CardProps) {
  const classes = className ? `${BASE_CLASSES} ${className}` : BASE_CLASSES

  if (as === 'header') {
    return (
      <header ref={ref} id={id} className={classes}>
        {children}
      </header>
    )
  }

  return (
    <div ref={ref} id={id} className={classes}>
      {children}
    </div>
  )
}
