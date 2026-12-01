import { SITE } from '../../content/site'
import { HERO_PARTS } from '../../motion/heroParts'
import { EyeIcon, MailIcon } from '../ui/Icons'
import { LinkButton } from '../ui/LinkButton'

const SOCIAL_ICONS = [
  { label: 'GitHub', href: SITE.links.github, src: SITE.links.githubIconUrl },
  { label: 'LinkedIn', href: SITE.links.linkedin, src: SITE.links.linkedinIconUrl },
]

function SocialActionLinks() {
  return (
    <>
      {SOCIAL_ICONS.map((item) => (
        <LinkButton
          key={item.label}
          variant="icon"
          href={item.href}
          external
          ariaLabel={item.label}
          title={item.label}
          className={HERO_PARTS.action}
        >
          <img src={item.src} alt="" className="w-[22px] h-[22px] object-contain" />
        </LinkButton>
      ))}
      <LinkButton
        variant="icon"
        href={SITE.links.email}
        ariaLabel={`Email ${SITE.links.emailAddress}`}
        title={`Email (${SITE.links.emailAddress})`}
        className={HERO_PARTS.action}
      >
        <MailIcon />
      </LinkButton>
    </>
  )
}

export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-center desk:justify-start gap-3 mt-7">
      <LinkButton
        variant="primary"
        href={SITE.resume.url}
        external
        title="Open resume PDF in new tab"
        className={HERO_PARTS.action}
      >
        <EyeIcon />
        <span>View resume (PDF)</span>
      </LinkButton>
      <SocialActionLinks />
    </div>
  )
}
