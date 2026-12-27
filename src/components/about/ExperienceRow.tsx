import type { Experience } from '../../types'
import { EntryHeading } from './EntryHeading'

interface ExperienceRowProps {
  job: Experience
}

export function ExperienceRow({ job }: ExperienceRowProps) {
  return (
    <li className="py-2">
      <EntryHeading title={job.role} organization={job.company} date={job.period} />
      <ul className="mt-1 list-disc pl-5 text-[0.92rem] text-soft">
        {job.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </li>
  )
}
