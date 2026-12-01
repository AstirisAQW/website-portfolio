import type { SkillGroup, SkillItem } from '../types/skill'
import { asset } from '../utils/asset'

export const SKILL_GROUPS: readonly SkillGroup[] = [
  'Programming languages',
  'Frameworks, libraries, and tools',
]

export const SKILLS: readonly SkillItem[] = [
  // Programming languages
  {
    name: 'C++',
    logo: asset('logos/cplusplus.svg'),
    group: 'Programming languages',
  },
  {
    name: 'Python',
    logo: asset('logos/python.svg'),
    group: 'Programming languages',
  },
  {
    name: 'TypeScript',
    logo: asset('logos/typescript.svg'),
    group: 'Programming languages',
  },
  {
    name: 'JavaScript',
    logo: asset('logos/javascript.svg'),
    group: 'Programming languages',
  },

  // Frameworks, libraries, and tools
  {
    name: 'React',
    logo: asset('logos/react.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'Tailwind CSS',
    logo: asset('logos/tailwindcss.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'PyTorch',
    logo: asset('logos/pytorch.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'OpenCV',
    logo: asset('logos/opencv.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'Supabase',
    logo: asset('logos/supabase.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'Git',
    logo: asset('logos/git.svg'),
    group: 'Frameworks, libraries, and tools',
  },
  {
    name: 'GitHub',
    logo: asset('logos/github.svg'),
    group: 'Frameworks, libraries, and tools',
  },
]
