import type { ImageRef } from './image'

export interface Project {
  id: string
  title: string
  summary: string
  stack: string[]
  sourceUrl: string
  demoUrl?: string
  image?: ImageRef
}
