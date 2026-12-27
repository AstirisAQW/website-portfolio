import { SITE } from '../../content/site'
import { HomeLink } from '../ui/HomeLink'
import { SectionLink } from '../ui/SectionLink'
import { CopyableEmail } from './CopyableEmail'
import { SocialLinks } from './SocialLinks'
import { VisitorMap } from './VisitorMap'

export function Footer() {
  return (
    <footer className="bg-ground/75 py-12 desk:py-16 text-soft">
      <div className="mx-auto max-w-container px-5 desk:px-8">
        <div className="flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-start">
          <div className="flex flex-col items-start gap-3">
            <HomeLink className="text-[1rem]" starClassName="w-5 h-5">
              <span>{SITE.hero.name}</span>
            </HomeLink>

            <CopyableEmail />
            <SocialLinks />
          </div>

          <VisitorMap />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-[0.85rem] text-soft min-[480px]:flex-row min-[480px]:items-center">
          <p className="mb-0 tabular-nums text-soft">
            © {new Date().getFullYear()} {SITE.hero.name}
          </p>

          <SectionLink
            to="top"
            className="inline-flex min-h-[44px] items-center font-display text-[0.85rem] font-medium text-soft no-underline transition-colors hover:text-ink hover:underline"
          >
            Back to top
          </SectionLink>
        </div>
      </div>
    </footer>
  )
}
