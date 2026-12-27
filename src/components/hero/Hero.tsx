import { useRef } from 'react'
import { SITE } from '../../content/site'
import { HeroActions } from './HeroActions'
import { PortraitFrame } from './PortraitFrame'
import { staggerDelay } from './staggerDelay'

const NAME_START_SECONDS = 0.04

export function Hero() {
  const headerRef = useRef<HTMLElement>(null)
  const words = SITE.hero.name.split(' ')

  return (
    <section
      ref={headerRef}
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-line bg-ground/75 focus:outline-none"
    >
      <div className="mx-auto max-w-container px-5 desk:px-8 py-12 desk:py-16">
        <div className="relative grid grid-cols-1 desk:grid-cols-[var(--spacing-portrait)_1fr] justify-items-center desk:justify-items-stretch text-center desk:text-left gap-10 desk:gap-16 items-center">
          <PortraitFrame headerRef={headerRef} />

          <div>
            <h1
              aria-label={SITE.hero.name}
              className="text-[2.6rem] desk:text-[3.9rem] font-bold leading-[1.1] text-ink"
            >
              {words.map((word, index) => (
                <span
                  key={word}
                  className="inline-block overflow-hidden pb-1 mr-[0.22em] last:mr-0"
                >
                  <span
                    className="hero-word inline-block"
                    style={staggerDelay(NAME_START_SECONDS, index)}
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
      </div>
    </section>
  )
}
