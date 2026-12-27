import type { Credential } from '../../types'
import { TechIcon } from '../ui/TechIcon'
import { EntryHeading } from './EntryHeading'

interface CredentialRowProps {
  item: Credential
}

export function CredentialRow({ item }: CredentialRowProps) {
  return (
    <li className="flex items-start gap-4 py-2">
      <div className="pt-0.5">
        <TechIcon src={item.logo} name={item.institution} size="xl" />
      </div>
      <div className="min-w-0 flex-1">
        <EntryHeading title={item.name} organization={item.organization} date={item.year} />
        {item.honors && (
          <span className="block text-[0.92rem] text-soft mt-0.5">{item.honors}</span>
        )}
      </div>
    </li>
  )
}
