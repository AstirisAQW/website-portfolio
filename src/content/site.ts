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
    "I'm a Computer Science graduate from Cagayan de Oro, and I enjoy creating software. I care about clean code, clear interfaces, and testing things properly. ",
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
