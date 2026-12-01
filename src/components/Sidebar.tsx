import { useRef } from 'react'
import { SECTIONS } from '../content/sections'
import { SITE } from '../content/site'
import { scrollToSection } from '../motion/smoothScroll'
import { useSidebarStarMotion } from '../motion/useSectionMotion'
import type { SectionId } from '../types/section'
import { ChevronRightIcon } from './ui/Icons'

interface SidebarProps {
  activeSection: SectionId
}

export function Sidebar({ activeSection }: SidebarProps) {
  const sidebarRef = useRef<HTMLElement>(null)

  useSidebarStarMotion(sidebarRef)

  const handleNavClick = (sectionId: SectionId) => {
    scrollToSection(sectionId)
  }

  return (
    <aside
      ref={sidebarRef}
      className="sticky top-0 z-10 -mx-pad-sm bg-panel border-b border-line px-pad-sm desk:static desk:mx-0 desk:border-b-0 desk:px-0"
    >
      <div className="desk:sticky desk:top-[max(1rem,calc(50vh-9.6rem))] desk:mt-[4.5rem]">
        {/* Star Image (Desktop Return-to-Top Landmark) */}
        <div className="hidden desk:flex justify-center pb-6">
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('top', 0)
            }}
            className="inline-block rounded-btn transition-opacity hover:opacity-80"
          >
            <img
              src={SITE.images.star.src}
              alt=""
              className="sidebar-star w-[140px] aspect-square max-w-full h-auto block select-none"
            />
          </a>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Main"
          className="flex flex-row items-center justify-center gap-6 desk:mx-auto desk:w-fit desk:flex-col desk:items-start desk:gap-0"
        >
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('top', 0)
            }}
            className="desk:hidden inline-flex items-center justify-center py-2 pr-1"
          >
            <img
              src={SITE.images.star.src}
              alt=""
              className="w-[24px] h-[24px] object-contain block select-none"
            />
          </a>
          {SECTIONS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.id)
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group flex justify-center desk:justify-start border-b-2 py-[0.75rem] desk:border-b-0 desk:py-[0.6rem] font-display font-medium no-underline transition-colors ${
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-ink hover:text-accent focus-visible:text-accent'
                }`}
              >
                <span className="relative inline-flex items-center">
                  <span
                    aria-hidden="true"
                    className={`hidden desk:inline-flex items-center absolute right-full mr-[0.45rem] text-accent transition-[transform,opacity] duration-300 ${
                      isActive
                        ? 'translate-x-0 opacity-100'
                        : '-translate-x-[6px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                    }`}
                  >
                    <ChevronRightIcon />
                  </span>
                  {item.label}
                </span>
              </a>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
