import type { Credential, Experience } from '../types'
import { asset } from '../utils/asset'

export const EXPERIENCE: readonly Experience[] = [
  {
    id: 'gigzph',
    role: 'Junior Programmer',
    company: 'GigzPH IT Solutions',
    period: 'June – September 2026',
    highlights: [
      'Entered and maintained records and content for a web-based POS platform, following project requirements and deadlines.',
    ],
  },
  {
    id: 'wela',
    role: 'Developer Intern',
    company: 'Wela School Systems',
    period: 'June – July 2025',
    highlights: [
      'Trained in building React and Flutter applications using Clean Architecture principles.',
      'Tested software manually, documented bugs, and helped fix them.',
    ],
  },
]

export const EDUCATION: readonly Credential[] = [
  {
    id: 'bs-cs',
    name: 'BS in Computer Science',
    institution: 'USTP',
    organization: 'University of Science and Technology of Southern Philippines',
    logo: asset('ustp-for-light-bg-1398x1536.png'),
    year: '2026',
    honors: "Cum Laude, DOST-SEI JLSS Scholar, Dean's List (7 semesters)",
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
