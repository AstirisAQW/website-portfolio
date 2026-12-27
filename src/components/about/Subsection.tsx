import type { ReactNode } from 'react'

interface SubsectionProps {
  title: string
  children: ReactNode
}

export function Subsection({ title, children }: SubsectionProps) {
  return (
    <div className="border-t border-line pt-7 mt-7 first:border-t-0 first:pt-0 first:mt-0">
      <h3 className="text-[1.25rem] mb-3.5">{title}</h3>
      {children}
    </div>
  )
}
