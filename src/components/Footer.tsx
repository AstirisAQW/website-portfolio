import { SITE } from '../content/site'
import { scrollToSection } from '../utils/scroll'
import { VisitorMap } from './VisitorMap'

export function Footer() {
  return (
    <footer className="bg-ground/85 py-8 text-soft">
      <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-6 px-5 desk:flex-row desk:items-center desk:px-8 text-[0.9rem]">
        <div className="flex flex-col items-center gap-1.5 desk:items-start">
          <p className="mb-0 tabular-nums text-soft">
            © {SITE.copyrightYear} {SITE.hero.name}
          </p>

          <nav
            aria-label="Footer contact and navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 desk:justify-start"
          >
            <a
              href={SITE.links.email}
              className="inline-flex min-h-[44px] items-center py-2 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
            >
              {SITE.links.emailAddress}
            </a>
            <a
              href={SITE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center py-2 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
            >
              GitHub
            </a>
            <a
              href={SITE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center py-2 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('top', 0)
              }}
              className="inline-flex min-h-[44px] items-center py-2 font-display text-[0.88rem] font-medium text-soft no-underline hover:text-ink hover:underline"
            >
              Back to top
            </a>
          </nav>
        </div>

        <VisitorMap />
      </div>
    </footer>
  )
}
