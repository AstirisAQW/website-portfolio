import type { ImageRef } from './image'

export interface SiteConfig {
  hero: {
    name: string
    role: string
    shortBio: string
  }
  aboutLead: string
  links: {
    github: string
    linkedin: string
    email: string
    emailAddress: string
    githubIconUrl: string
    linkedinIconUrl: string
  }
  resume: {
    url: string
    fileName: string
  }
  images: {
    portrait: ImageRef
    star: ImageRef
    texture: string
  }
  copyrightYear: string
}
