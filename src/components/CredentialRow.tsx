import type { Credential } from '../types/profile'
import { TechIcon } from './TechIcon'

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
        <strong className="block font-display text-[1.08rem] font-semibold text-ink leading-snug">
          {item.name}
        </strong>
        <span className="block text-[0.95rem] text-body">
          {item.organization},{' '}
          <span className="font-body text-[0.88rem] text-soft tabular-nums">{item.year}</span>
        </span>
        {item.honors && (
          <span className="block text-[0.92rem] text-soft mt-0.5">{item.honors}</span>
        )}
      </div>
    </li>
  )
}
