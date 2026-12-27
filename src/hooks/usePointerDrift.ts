import { type RefObject, useEffect } from 'react'
import { frameThrottle } from '../utils/frame'
import { MQ_MOTION_WITH_MOUSE, runWhileMatches } from '../utils/media'

const CUTOUT_DRIFT_PX = 6
const ARCH_DRIFT_PX = -3

function getOffsetFromCenter(clientX: number, area: HTMLElement): number {
  const { left, width } = area.getBoundingClientRect()
  return width === 0 ? 0 : ((clientX - left) / width - 0.5) * 2
}

function driftWithPointer(area: HTMLElement, cutout: HTMLElement, arch: HTMLElement): () => void {
  let offset = 0

  const applyDrift = frameThrottle(() => {
    cutout.style.transform = `translate3d(${offset * CUTOUT_DRIFT_PX}px, 0, 0)`
    arch.style.transform = `translate3d(${offset * ARCH_DRIFT_PX}px, 0, 0)`
  })

  const followPointer = (e: MouseEvent) => {
    offset = getOffsetFromCenter(e.clientX, area)
    applyDrift()
  }

  const recenter = () => {
    offset = 0
    applyDrift()
  }

  area.addEventListener('mousemove', followPointer)
  area.addEventListener('mouseleave', recenter)

  return () => {
    area.removeEventListener('mousemove', followPointer)
    area.removeEventListener('mouseleave', recenter)
    applyDrift.cancel()
    cutout.style.transform = ''
    arch.style.transform = ''
  }
}

export function usePointerDrift(
  areaRef: RefObject<HTMLElement | null>,
  cutoutRef: RefObject<HTMLElement | null>,
  archRef: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const area = areaRef.current
    const cutout = cutoutRef.current
    const arch = archRef.current
    if (!area || !cutout || !arch) return
    return runWhileMatches(MQ_MOTION_WITH_MOUSE, () => driftWithPointer(area, cutout, arch))
  }, [areaRef, cutoutRef, archRef])
}
