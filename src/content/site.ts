import type { SiteConfig } from '../types'
import { asset, imageRef } from '../utils/asset'

const EMAIL_ADDRESS = 'joseph.deysolong624@gmail.com'
const RESUME_FILE_NAME = 'Resume_Deysolong_Joseph.pdf'

export const SITE: SiteConfig = {
  hero: {
    name: 'Joseph Deysolong',
    role: 'Programmer',
    shortBio:
      'I build full-stack web apps, developer tools, and applied machine learning software with TypeScript and Python.',
  },
  aboutLead:
    'I am a Computer Science graduate (cum laude) with Career Service Professional eligibility. I work in software development, web development, machine learning, and data analysis, with experience from a 240-hour developer internship, project-based work on a web-based POS platform, and academic research.',
  links: {
    github: 'https://github.com/AstirisAQW',
    linkedin: 'https://www.linkedin.com/in/joseph-deysolong/',
    email: `mailto:${EMAIL_ADDRESS}`,
    emailAddress: EMAIL_ADDRESS,
  },
  resume: {
    url: asset(RESUME_FILE_NAME),
    fileName: RESUME_FILE_NAME,
  },
  images: {
    portrait: imageRef(
      'joseph-deysolong-grad-portrait-transparent.webp',
      'Joseph Deysolong in graduation attire',
    ),
    star: asset('astiris-star.png'),
    texture: asset('background-1.webp'),
  },
}
