import { SITE } from '../../content/site'
import { EyeIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/Icons'
import { LinkButton } from '../ui/LinkButton'
import { staggerDelay } from './staggerDelay'

const ACTIONS_START_SECONDS = 0.16

export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-center desk:justify-start gap-3 mt-7">
      <LinkButton
        variant="primary"
        href={SITE.resume.url}
        external
        title="Open resume PDF in new tab"
        className="hero-action"
        style={staggerDelay(ACTIONS_START_SECONDS, 0)}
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
        style={staggerDelay(ACTIONS_START_SECONDS, 1)}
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
        style={staggerDelay(ACTIONS_START_SECONDS, 2)}
      >
        <LinkedInIcon className="w-[20px] h-[20px]" />
      </LinkButton>

      <LinkButton
        variant="icon"
        href={SITE.links.email}
        ariaLabel={`Email ${SITE.links.emailAddress}`}
        title={`Email (${SITE.links.emailAddress})`}
        className="hero-action"
        style={staggerDelay(ACTIONS_START_SECONDS, 3)}
      >
        <MailIcon />
      </LinkButton>
    </div>
  )
}
