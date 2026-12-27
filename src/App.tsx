import { useRef } from 'react'
import { AboutSection } from './components/about/AboutSection'
import { BackgroundTexture } from './components/BackgroundTexture'
import { Footer } from './components/footer/Footer'
import { Hero } from './components/hero/Hero'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { ResumeSection } from './components/resume/ResumeSection'
import { TopNav } from './components/TopNav'
import { SECTION_IDS } from './content/sections'
import { useActiveSection } from './hooks/useActiveSection'
import { useScrollReveals } from './hooks/useScrollReveals'

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  const appRef = useRef<HTMLDivElement>(null)

  useScrollReveals(appRef)

  return (
    <div ref={appRef} className="relative isolate min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-btn focus:border focus:border-line focus:bg-panel focus:px-4 focus:py-2 focus:font-display focus:text-[0.9rem] focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <BackgroundTexture />
      <TopNav activeSection={activeSection} />
      <main id="main-content" className="focus:outline-none">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ResumeSection />
      </main>
      <Footer />
    </div>
  )
}
