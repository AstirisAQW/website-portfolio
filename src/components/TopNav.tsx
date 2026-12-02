import { SECTIONS } from '../content/sections'
import { SITE } from '../content/site'
import type { SectionId } from '../types'
import { scrollToSection } from '../utils/scroll'

interface TopNavProps {
  activeSection: SectionId | null
}

export function TopNav({ activeSection }: TopNavProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-panel text-ink">
      <div className="mx-auto flex h-14 max-w-container items-center justify-between gap-2 px-3.5 desk:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('top', 0)
          }}
          className="inline-flex shrink-0 items-center gap-2 desk:gap-2.5 font-display text-[0.9rem] desk:text-[1rem] font-semibold tracking-[-0.01em] text-ink no-underline whitespace-nowrap transition-colors hover:text-accent"
        >
          <img
            src={SITE.images.star.src}
            alt=""
            className="w-5 h-5 desk:w-6 desk:h-6 object-contain block select-none"
          />
          <span className="hidden min-[480px]:inline">{SITE.hero.name}</span>
          <span className="min-[480px]:hidden">Joseph</span>
        </a>

        <nav aria-label="Main" className="flex items-center gap-3 desk:gap-7">
          {SECTIONS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex h-14 items-center border-b-2 font-display text-[0.84rem] desk:text-[0.94rem] font-medium no-underline whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-body hover:text-ink focus-visible:text-ink'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
