import { SITE } from '../../content/site'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { getDesktopQuery } from '../../utils/media'
import { DownloadIcon, ExternalLinkIcon } from '../ui/Icons'
import { LinkButton } from '../ui/LinkButton'
import { Section } from '../ui/Section'
import { ResumePreview } from './ResumePreview'
import { ResumeSummary } from './ResumeSummary'

export function ResumeSection() {
  const isDesktop = useMediaQuery(getDesktopQuery())

  return (
    <Section id="resume" background="bg-panel">
      {!isDesktop && <ResumeSummary />}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <LinkButton variant="primary" href={SITE.resume.url} external>
          <ExternalLinkIcon />
          <span>Open resume PDF</span>
        </LinkButton>

        <LinkButton variant="outline" href={SITE.resume.url} download={SITE.resume.fileName}>
          <DownloadIcon />
          <span>Download PDF</span>
        </LinkButton>
      </div>
      {isDesktop && <ResumePreview />}
    </Section>
  )
}
