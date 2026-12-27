import { SITE } from '../../content/site'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { Button } from '../ui/Button'

const COPY_LABELS = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }

export function CopyableEmail() {
  const { status, copy } = useCopyToClipboard(SITE.links.emailAddress)

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={SITE.links.email}
        className="inline-flex min-h-[44px] items-center font-display text-[1.02rem] font-medium text-ink no-underline transition-colors hover:text-accent hover:underline"
      >
        {SITE.links.emailAddress}
      </a>

      <Button size="sm" onClick={copy} aria-live="polite">
        {COPY_LABELS[status]}
      </Button>
    </div>
  )
}
