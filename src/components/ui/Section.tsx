import type { ReactNode } from 'react'
import { getSectionLabel } from '../../content/sections'
import type { SectionId } from '../../types'

interface SectionProps {
  id: SectionId
  background: 'bg-panel' | 'bg-ground/75'
  children: ReactNode
}

export function Section({ id, background, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`border-b border-line ${background} py-14 desk:py-20 scroll-mt-16 focus:outline-none`}
    >
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel(id)}</h2>
        {children}
      </div>
    </section>
  )
}
