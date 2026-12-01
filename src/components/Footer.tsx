import { SITE } from '../content/site'
import { scrollToSection } from '../motion/smoothScroll'

export function Footer() {
  return (
    <footer className="py-6 px-4 desk:px-6 text-center text-[0.9rem] text-soft">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-2.5 desk:flex-row">
        <p className="mb-0 tabular-nums">
          © {SITE.copyrightYear} {SITE.hero.name}
        </p>

        <nav
          aria-label="Footer contact and navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1"
        >
          <a
            href={SITE.links.email}
            className="py-1 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
          >
            {SITE.links.emailAddress}
          </a>
          <a
            href={SITE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
          >
            GitHub
          </a>
          <a
            href={SITE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 font-display text-[0.88rem] font-medium text-ink no-underline hover:text-accent hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('top', 0)
            }}
            className="py-1 font-display text-[0.88rem] font-medium text-soft no-underline hover:text-ink hover:underline"
          >
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  )
}
