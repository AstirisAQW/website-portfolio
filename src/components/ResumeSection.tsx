import { useSyncExternalStore } from 'react'
import { getSectionLabel } from '../content/sections'
import { SITE } from '../content/site'
import { MQ_DESKTOP } from '../utils/scroll'
import { DownloadIcon, ExternalLinkIcon } from './ui/Icons'
import { LinkButton } from './ui/LinkButton'

function subscribeDesktop(callback: () => void): () => void {
  const mql = window.matchMedia(MQ_DESKTOP)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(MQ_DESKTOP).matches
}

function getServerSnapshot(): boolean {
  return false
}

export function ResumeSection() {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot)

  return (
    <section
      id="resume"
      className="border-b border-line bg-panel py-14 desk:py-20 scroll-mt-16 focus:outline-none"
    >
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel('resume')}</h2>

        {!isDesktop && (
          <div className="mb-4 rounded-strip border border-line bg-card p-4">
            <p className="mb-1 font-display text-[0.98rem] font-medium text-ink">
              Resume — {SITE.hero.name}
            </p>
            <p className="mb-0 text-[0.9rem] text-soft">
              1-page PDF summarizing technical stack, machine learning and full-stack software
              projects, and academic credentials.
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 mb-5">
          <LinkButton variant="primary" href={SITE.resume.url} external>
            <ExternalLinkIcon />
            <span>Open in new tab</span>
          </LinkButton>

          <LinkButton variant="outline" href={SITE.resume.url} download={SITE.resume.fileName}>
            <DownloadIcon />
            <span>Download PDF</span>
          </LinkButton>
        </div>

        {isDesktop && (
          <div className="overflow-hidden rounded-strip border border-line bg-card">
            <object
              data={`${SITE.resume.url}#view=FitH`}
              type="application/pdf"
              aria-label={`${SITE.hero.name} resume PDF`}
              className="block w-full h-[70vh]"
            >
              <div className="p-6 text-center text-soft">
                <p className="mx-auto mb-3">Inline PDF preview is not available in this browser.</p>
                <a
                  href={SITE.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-medium text-accent underline underline-offset-4"
                >
                  Open resume PDF
                </a>
              </div>
            </object>
          </div>
        )}
      </div>
    </section>
  )
}
