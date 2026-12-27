export interface ImageRef {
  src: string
  alt: string
}

export type SectionId = 'about' | 'projects' | 'resume'

export interface SectionInfo {
  id: SectionId
  label: string
}

export interface Credential {
  id: string
  name: string
  institution: string
  organization: string
  logo: string
  year: string
  honors?: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  highlights: readonly string[]
}

export interface Project {
  id: string
  title: string
  summary: string
  stack: string[]
  sourceUrl?: string
  demoUrl?: string
  image?: ImageRef
}

interface SkillWithLogo {
  name: string
  logo: string
}

export interface SkillGroup {
  title: string
  withLogo: readonly SkillWithLogo[]
  withoutLogo: readonly string[]
}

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
  }
  resume: {
    url: string
    fileName: string
  }
  images: {
    portrait: ImageRef
    star: string
    texture: string
  }
}
