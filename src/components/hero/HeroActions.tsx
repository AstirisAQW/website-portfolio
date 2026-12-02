import type { CSSProperties } from 'react'
import { SITE } from '../../content/site'
import { EyeIcon, GitHubIcon, MailIcon } from '../ui/Icons'
import { LinkButton } from '../ui/LinkButton'

function delayStyle(index: number): CSSProperties {
  return { '--anim-delay': `${0.38 + index * 0.07}s` } as CSSProperties
}

export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-center desk:justify-start gap-3 mt-7">
      <LinkButton
        variant="primary"
        href={SITE.resume.url}
        external
        title="Open resume PDF in new tab"
        className="hero-action"
        style={delayStyle(0)}
      >
        <EyeIcon />
        <span>View resume (PDF)</span>
      </LinkButton>

      <LinkButton
        variant="icon"
        href={SITE.links.github}
        external
        ariaLabel="GitHub"
        title="GitHub"
        className="hero-action"
        style={delayStyle(1)}
      >
        <GitHubIcon className="w-[21px] h-[21px]" />
      </LinkButton>

      <LinkButton
        variant="icon"
        href={SITE.links.linkedin}
        external
        ariaLabel="LinkedIn"
        title="LinkedIn"
        className="hero-action"
        style={delayStyle(2)}
      >
        <img src={SITE.links.linkedinIconUrl} alt="" className="w-[22px] h-[22px] object-contain" />
      </LinkButton>

      <LinkButton
        variant="icon"
        href={SITE.links.email}
        ariaLabel={`Email ${SITE.links.emailAddress}`}
        title={`Email (${SITE.links.emailAddress})`}
        className="hero-action"
        style={delayStyle(3)}
      >
        <MailIcon />
      </LinkButton>
    </div>
  )
}
