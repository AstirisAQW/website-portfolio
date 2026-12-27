import { SITE } from '../../content/site'

export function ResumeSummary() {
  return (
    <div className="mb-4 rounded-strip border border-line bg-card p-4">
      <p className="mb-1 font-display text-[0.98rem] font-medium text-ink">
        Resume — {SITE.hero.name}
      </p>
      <p className="mb-0 text-[0.9rem] text-soft">
        1-page PDF summarizing technical stack, machine learning and full-stack software projects,
        and academic credentials.
      </p>
    </div>
  )
}
