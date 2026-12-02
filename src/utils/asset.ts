import type { ImageRef } from '../types'

export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

export function imageRef(fileName: string, alt: string): ImageRef {
  return {
    src: asset(fileName),
    alt,
  }
}
