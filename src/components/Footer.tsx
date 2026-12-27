import { useEffect, useRef, useState } from 'react'
import { SITE } from '../content/site'
import { scrollToSection } from '../utils/scroll'
import { GitHubIcon, LinkedInIcon } from './ui/Icons'
import { VisitorMap } from './footer/VisitorMap'

export function Footer() {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(SITE.links.emailAddress)
      setCopied(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer className="bg-ground/75 py-12 desk:py-16 text-soft">
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <div className="flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-start">
          <div className="flex flex-col items-start gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('top', 0)
              }}
              className="inline-flex items-center gap-2 font-display text-[1rem] font-semibold tracking-[-0.01em] text-ink no-underline transition-colors hover:text-accent"
            >
              <img
                src={SITE.images.star.src}
                alt=""
                className="w-5 h-5 object-contain block select-none"
              />
              <span>{SITE.hero.name}</span>
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE.links.email}
                className="inline-flex min-h-[44px] items-center font-display text-[1.02rem] font-medium text-ink no-underline transition-colors hover:text-accent hover:underline"
              >
                {SITE.links.emailAddress}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-btn border border-line bg-panel px-3 py-1 font-display text-[0.8rem] font-medium text-body transition-colors hover:border-ink hover:text-ink"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={SITE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[0.9rem] font-medium text-body no-underline transition-colors hover:text-accent hover:underline"
              >
                <GitHubIcon />
                <span>GitHub</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>

              <a
                href={SITE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[0.9rem] font-medium text-body no-underline transition-colors hover:text-accent hover:underline"
              >
                <LinkedInIcon className="w-[15px] h-[15px]" />
                <span>LinkedIn</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </nav>
          </div>

          <VisitorMap />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-[0.85rem] text-soft min-[480px]:flex-row min-[480px]:items-center">
          <p className="mb-0 tabular-nums text-soft">
            © {SITE.copyrightYear} {SITE.hero.name}
          </p>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('top', 0)
            }}
            className="inline-flex min-h-[44px] items-center font-display text-[0.85rem] font-medium text-soft no-underline transition-colors hover:text-ink hover:underline"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
