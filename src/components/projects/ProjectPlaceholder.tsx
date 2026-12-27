import type { Project } from '../../types'

interface ProjectPlaceholderProps {
  project: Project
}

export function ProjectPlaceholder({ project }: ProjectPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] w-full flex-col justify-between rounded-thumb border border-line bg-card p-4 font-display select-none"
    >
      <span className="text-[0.95rem] font-semibold text-ink">{project.title}</span>
      <span className="truncate text-[0.8rem] text-soft">{project.stack.join(' · ')}</span>
    </div>
  )
}
