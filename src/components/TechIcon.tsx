import { useState } from 'react'

interface TechIconProps {
  src: string
  name: string
  size?: 'sm' | 'xl'
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7 text-[11px]',
  xl: 'h-14 w-14 text-sm',
} as const

export function TechIcon({ src, name, size = 'sm' }: TechIconProps) {
  const [failed, setFailed] = useState(false)

  const dimensions = SIZE_CLASSES[size]

  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`${dimensions} shrink-0 object-contain`}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`${dimensions} inline-flex shrink-0 items-center justify-center border border-line bg-card font-display font-medium text-soft select-none`}
    >
      {name.slice(0, 2)}
    </span>
  )
}
