import type { ReactNode } from 'react'
import { SITE } from '../../content/site'
import { ExternalLink } from '../ui/ExternalLink'
import { GitHubIcon, LinkedInIcon } from '../ui/Icons'

interface SocialLinkProps {
  href: string
  label: string
  icon: ReactNode
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return (
    <ExternalLink
      href={href}
      className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[0.9rem] font-medium text-body no-underline transition-colors hover:text-accent hover:underline"
    >
      {icon}
      <span>{label}</span>
    </ExternalLink>
  )
}

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <SocialLink href={SITE.links.github} label="GitHub" icon={<GitHubIcon />} />
      <SocialLink
        href={SITE.links.linkedin}
        label="LinkedIn"
        icon={<LinkedInIcon className="w-[15px] h-[15px]" />}
      />
    </nav>
  )
}
