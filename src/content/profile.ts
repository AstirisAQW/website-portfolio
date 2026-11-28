import type { Credential } from '../types/profile'
import { asset } from '../utils/asset'

export const EDUCATION: readonly Credential[] = [
  {
    id: 'bs-cs',
    name: 'BS in Computer Science',
    institution: 'USTP',
    organization: 'University of Science and Technology of Southern Philippines',
    logo: asset('ustp-for-light-bg-1398x1536.png'),
    year: '2026',
    honors: 'Cum Laude, DOST-SEI JLSS Scholar',
  },
]

export const CERTIFICATIONS: readonly Credential[] = [
  {
    id: 'cisco-networking',
    name: 'Networking Basics',
    institution: 'Cisco',
    organization: 'Cisco',
    logo: asset('cisco-networking-basics-badge.png'),
    year: '2024',
  },
]
