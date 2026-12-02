import type { SiteConfig } from '../types'
import { asset, imageRef } from '../utils/asset'

export const SITE: SiteConfig = {
  hero: {
    name: 'Joseph Deysolong',
    role: 'Programmer',
    shortBio:
      'I build full-stack web apps, developer tools, and applied machine learning software with TypeScript and Python.',
  },
  aboutLead:
    "I have a Bachelor's degree in Computer Science and a background in software development, working with Python, React, Next.js, JavaScript, and TypeScript.",
  links: {
    github: 'https://github.com/AstirisAQW',
    linkedin: 'https://www.linkedin.com/in/joseph-deysolong/',
    email: 'mailto:joseph.deysolong624@gmail.com',
    emailAddress: 'joseph.deysolong624@gmail.com',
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
