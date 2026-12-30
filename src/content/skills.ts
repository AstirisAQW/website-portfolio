import type { SkillGroup } from '../types'
import { asset } from '../utils/asset'

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Programming languages',
    withLogo: [
      { name: 'C++', logo: asset('logos/cplusplus.svg') },
      { name: 'Python', logo: asset('logos/python.svg') },
      { name: 'TypeScript', logo: asset('logos/typescript.svg') },
      { name: 'JavaScript', logo: asset('logos/javascript.svg') },
    ],
    withoutLogo: ['Java', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks, libraries, and tools',
    withLogo: [
      { name: 'React', logo: asset('logos/react.svg') },
      { name: 'Tailwind CSS', logo: asset('logos/tailwindcss.svg') },
      { name: 'PyTorch', logo: asset('logos/pytorch.svg') },
      { name: 'OpenCV', logo: asset('logos/opencv.svg') },
      { name: 'Supabase', logo: asset('logos/supabase.svg') },
      { name: 'Git', logo: asset('logos/git.svg') },
      { name: 'GitHub', logo: asset('logos/github.svg') },
      { name: 'Docker', logo: asset('logos/docker.svg') },
    ],
    withoutLogo: [
      'Next.js',
      'Node.js',
      'Express',
      'FastAPI',
      'Flutter',
      'scikit-learn',
      'pandas',
      'NumPy',
      'NetworkX',
      'ONNX Runtime',
      'React Flow',
      'PostgreSQL',
      'SQLite',
      'Jupyter Notebook',
      'Kaggle',
      'Vercel',
    ],
  },
]
