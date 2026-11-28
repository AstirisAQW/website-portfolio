import { useSyncExternalStore } from 'react'
import { getSectionLabel } from '../content/sections'
import { SITE } from '../content/site'
import { MQ_DESKTOP } from '../motion/constants'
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
    <section id="resume" className="pt-[4.5rem] pb-4 scroll-mt-4">
      <h2 className="reveal text-[2.1rem] mb-4">{getSectionLabel('resume')}</h2>

      {/* Inline PDF Preview (mounted and shown only from 860px up) */}
      {isDesktop && (
        <div
          data-lenis-prevent
          className="my-5 overflow-hidden rounded-strip border border-line bg-card"
        >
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

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <LinkButton variant="primary" href={SITE.resume.url} external>
          <ExternalLinkIcon />
          <span>Open in new tab</span>
        </LinkButton>

        <LinkButton variant="outline" href={SITE.resume.url} download={SITE.resume.fileName}>
          <DownloadIcon />
          <span>Download</span>
        </LinkButton>
      </div>
    </section>
  )
}
