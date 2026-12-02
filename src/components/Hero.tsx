import { type CSSProperties, useRef } from 'react'
import { SITE } from '../content/site'
import { HeroActions } from './hero/HeroActions'
import { PortraitFrame } from './hero/PortraitFrame'
import { Card } from './ui/Card'

export function Hero() {
  const headerRef = useRef<HTMLElement>(null)
  const words = SITE.hero.name.split(' ')

  return (
    <Card
      as="header"
      ref={headerRef}
      id="top"
      className="relative overflow-hidden mb-5 desk:mb-8 pb-10 desk:pb-14 focus:outline-none"
    >
      <div className="relative grid grid-cols-1 desk:grid-cols-[var(--spacing-portrait)_1fr] justify-items-center desk:justify-items-stretch text-center desk:text-left gap-10 desk:gap-16 items-center pt-4 desk:pt-6">
        <PortraitFrame headerRef={headerRef} />

        <div>
          <h1
            aria-label={SITE.hero.name}
            className="text-[2.6rem] desk:text-[3.9rem] font-bold leading-[1.1] text-ink"
          >
            {words.map((word, index) => (
              <span key={word} className="inline-block overflow-hidden pb-1 mr-[0.22em] last:mr-0">
                <span
                  className="hero-word inline-block"
                  style={{ '--anim-delay': `${0.1 + index * 0.08}s` } as CSSProperties}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-role font-display font-medium text-[1.5rem] desk:text-[1.9rem] text-soft mt-3 mb-5">
            {SITE.hero.role}
          </p>

          <p className="hero-lead text-[1.1rem] max-w-[34rem] text-body mx-auto desk:mx-0 mb-0">
            {SITE.hero.shortBio}
          </p>

          <HeroActions />
        </div>
      </div>
    </Card>
  )
}
