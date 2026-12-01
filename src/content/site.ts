import type { SiteConfig } from '../types/site'
import { asset, imageRef } from '../utils/asset'

export const SITE: SiteConfig = {
  hero: {
    name: 'Joseph Deysolong',
    role: 'Software Engineer',
    shortBio:
      'Computer Science graduate from USTP (Cum Laude, DOST-SEI Scholar) building full-stack web applications, graph machine learning tools, and applied computer vision systems.',
  },
  aboutLead:
    'I build software where algorithmic rigor meets practical product engineering—from temporal graph anomaly detection in PyTorch to full-stack TypeScript web platforms and automated grading tools.',
  links: {
    github: 'https://github.com/AstirisAQW',
    linkedin: 'https://www.linkedin.com/in/joseph-deysolong/',
    email: 'mailto:joseph.deysolong624@gmail.com',
    emailAddress: 'joseph.deysolong624@gmail.com',
    githubIconUrl: asset('logos/github.svg'),
    linkedinIconUrl: asset('logos/linkedin.svg'),
  },
  resume: {
    url: asset('Resume_Deysolong_Joseph.pdf'),
    fileName: 'Resume_Deysolong_Joseph.pdf',
  },
  images: {
    portrait: imageRef(
      'joseph-deysolong-grad-portrait-transparent.png',
      'Joseph Deysolong in graduation attire',
    ),
    star: imageRef('astiris-star.png', ''),
    texture: asset('background-1.png'),
  },
  copyrightYear: '2026',
}
