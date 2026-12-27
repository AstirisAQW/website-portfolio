import type { ComponentProps } from 'react'

const SIZE_CLASSES = {
  sm: 'px-3 text-[0.8rem] text-body hover:text-ink',
  md: 'px-4 text-[0.88rem] text-ink',
} as const

interface ButtonProps extends Omit<ComponentProps<'button'>, 'type' | 'className'> {
  size: keyof typeof SIZE_CLASSES
}

export function Button({ size, ...buttonProps }: ButtonProps) {
  return (
    <button
      {...buttonProps}
      type="button"
      className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-btn border border-line bg-panel py-1 font-display font-medium transition-colors hover:border-ink ${SIZE_CLASSES[size]}`}
    />
  )
}
