import type { SkillGroup } from '../../types'
import { TechIcon } from '../ui/TechIcon'

interface SkillListProps {
  group: SkillGroup
}

export function SkillList({ group }: SkillListProps) {
  return (
    <>
      <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
        {group.withLogo.map((skill) => (
          <li key={skill.name} className="flex items-center gap-[0.6rem] py-[0.25rem]">
            <TechIcon src={skill.logo} name={skill.name} size="sm" />
            <span className="text-[0.95rem]">{skill.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 mb-0 text-[0.92rem] text-soft">Also: {group.withoutLogo.join(', ')}</p>
    </>
  )
}
