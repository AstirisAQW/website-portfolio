import { SITE } from '../../content/site'
import { ExternalLink } from '../ui/ExternalLink'

export function ResumePreview() {
  return (
    <div className="overflow-hidden rounded-strip border border-line bg-card">
      <object
        data={`${SITE.resume.url}#view=FitH`}
        type="application/pdf"
        aria-label={`${SITE.hero.name} resume PDF`}
        className="block w-full h-[70vh]"
      >
        <div className="p-6 text-center text-soft">
          <p className="mx-auto mb-3">Inline PDF preview is not available in this browser.</p>
          <ExternalLink
            href={SITE.resume.url}
            className="font-display font-medium text-accent underline underline-offset-4"
          >
            Open resume PDF
          </ExternalLink>
        </div>
      </object>
    </div>
  )
}
