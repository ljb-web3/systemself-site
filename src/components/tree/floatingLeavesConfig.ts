/** Geometry uses the same 1200 × 1600 coordinate system as CyberneticTree. */
export const floatingLeavesConfig = {
  soilY: 650,
  top: 65,
  minimumSoilDistance: 115,
  scale: 2.6,
  scaleVariation: .12,
  duration: 28,
  durationVariation: 10,
  horizontalAmplitude: 18,
  rotation: 24,
  opacity: 1,
  fadeFraction: .12,
  stabilizationSeconds: .3,
  touchTarget: 48,
  maximumDesktopLeaves: 12,
  maximumMobileLeaves: 4,
  previewCount: 4,
} as const

export function leafSeed(id: string) {
  let value = 2166136261
  for (const char of id) value = Math.imul(value ^ char.charCodeAt(0), 16777619)
  return (value >>> 0) / 4294967296
}

export type LeafLayout = { x: number; phase: number; amplitude: number; scale: number; target: number; duration: number; rotation: number; titleWidth: number; titleX: number }

export function leafLayout(id: string, index: number, count: number, visibleWidth: number, pixelScale: number): LeafLayout {
  const c = floatingLeavesConfig
  const seed = leafSeed(id)
  const narrow = visibleWidth < 700
  const left = (1200 - visibleWidth) / 2
  const columns = Math.min(count, narrow ? 2 : 4)
  const column = index % columns
  const margin = Math.max(50, c.touchTarget * pixelScale)
  const x = left + margin + (visibleWidth - margin * 2) * (columns === 1 ? .5 : column / (columns - 1))
  const amplitude = Math.min(c.horizontalAmplitude * (.55 + seed * .45), margin / 3)
  const titleWidth = Math.min(230 * pixelScale, visibleWidth - 72 * pixelScale)
  return {
    x,
    phase: (.16 + index / Math.max(count, 1)) % 1,
    amplitude,
    scale: Math.max(c.scale + seed * c.scaleVariation, 2.4 * pixelScale),
    target: c.touchTarget * pixelScale,
    duration: c.duration + seed * c.durationVariation,
    rotation: c.rotation * (.6 + seed * .4),
    titleWidth,
    titleX: Math.max(left + 36 * pixelScale, Math.min(x - titleWidth / 2, left + visibleWidth - titleWidth - 36 * pixelScale)) - x,
  }
}

export function leafPose(progress: number, layout: LeafLayout) {
  const c = floatingLeavesConfig
  const p = ((progress % 1) + 1) % 1
  // Decelerate in the last 30% before fading and restarting at the canopy.
  const descent = (p <= .7 ? p : .7 + .15 * (1 - ((1 - p) / .3) ** 2)) / .85
  const radius = layout.scale * 10 * 1.15
  const bottom = c.soilY - c.minimumSoilDistance - radius
  return {
    x: layout.x + Math.sin(p * Math.PI * 4) * layout.amplitude + Math.sin(p * Math.PI * 6) * layout.amplitude * .2,
    y: c.top + (bottom - c.top) * descent,
    rotation: Math.sin(p * Math.PI * 4 + layout.phase * Math.PI) * layout.rotation,
    opacity: Math.max(.55, Math.min(1, p / c.fadeFraction, (1 - p) / c.fadeFraction)) * c.opacity,
  }
}
