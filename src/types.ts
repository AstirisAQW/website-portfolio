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

export interface Project {
  id: string
  title: string
  summary: string
  stack: string[]
  sourceUrl: string
  demoUrl?: string
  image?: ImageRef
}

export type SkillGroup = 'Programming languages' | 'Frameworks, libraries, and tools'

export interface SkillItem {
  name: string
  logo: string
  group: SkillGroup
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
