import { SECTIONS } from '../content/sections'
import { SITE } from '../content/site'
import type { SectionId } from '../types'
import { HomeLink } from './ui/HomeLink'
import { SectionLink } from './ui/SectionLink'

interface TopNavProps {
  activeSection: SectionId | null
}

const [firstName] = SITE.hero.name.split(' ')

export function TopNav({ activeSection }: TopNavProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-panel text-ink">
      <div className="mx-auto flex h-14 max-w-container items-center justify-between gap-2 px-3.5 desk:px-8">
        <HomeLink
          className="shrink-0 desk:gap-2.5 text-[0.9rem] desk:text-[1rem] whitespace-nowrap"
          starClassName="w-5 h-5 desk:w-6 desk:h-6"
        >
          <span className="hidden min-[480px]:inline">{SITE.hero.name}</span>
          <span className="min-[480px]:hidden">{firstName}</span>
        </HomeLink>

        <nav aria-label="Main" className="flex items-center gap-3 desk:gap-7">
          {SECTIONS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <SectionLink
                key={item.id}
                to={item.id}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex h-14 items-center border-b-2 font-display text-[0.84rem] desk:text-[0.94rem] font-medium no-underline whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-body hover:text-ink focus-visible:text-ink'
                }`}
              >
                {item.label}
              </SectionLink>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
