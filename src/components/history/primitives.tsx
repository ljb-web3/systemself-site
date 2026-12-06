import type { ReactNode } from 'react'
import { animationConfig as c, precision as q } from './animationConfig'

export function Entity({ x = 0, y = 0, children }: { x?: number; y?: number; children: ReactNode }) {
  return <g transform={`translate(${q(x)} ${q(y)})`}>{children}</g>
}
export function EntityBoundary({ radius = c.radius, height = radius * 2, deformation = 0, reveal = 1, opacity = 1 }: { radius?: number; height?: number; deformation?: number; reveal?: number; opacity?: number }) {
  const shared = { fill: 'none', opacity: q(opacity), pathLength: 1, strokeDasharray: '1', strokeDashoffset: q(1 - reveal), strokeLinejoin: 'miter' as const }
  if (deformation === 0) return <rect x={-q(radius)} y={-q(height / 2)} width={q(radius * 2)} height={q(height)} {...shared} />
  const r = radius, h = height / 2, step = radius * c.deformationStep * deformation
  // Every corner stays orthogonal as the boundary develops stepped sections.
  return <path d={`M${q(-r)} ${q(-h)} H${q(r - step)} V${q(-h + step)} H${q(r + step)} V${q(h)} H${q(-r + step)} V${q(h - step)} H${q(-r)} Z`} {...shared} />
}
export function InternalPoint({ radius = c.pointRadius, opacity = 1 }: { radius?: number; opacity?: number }) {
  return <rect x={-q(radius)} y={-q(radius)} width={q(radius * 2)} height={q(radius * 2)} opacity={q(opacity)} fill="currentColor" stroke="none" />
}
export function Particle({ x, y, width = c.fragmentWidth, height = c.fragmentHeight, opacity = 1 }: { x: number; y: number; width?: number; height?: number; opacity?: number }) {
  return <rect x={q(x - width / 2)} y={q(y - height / 2)} width={q(width)} height={q(height)} opacity={q(opacity)} fill="currentColor" stroke="none" />
}
export function Connection({ a, b, reveal = 1 }: { a: [number, number]; b: [number, number]; reveal?: number }) {
  return <path d={`M${q(a[0])} ${q(a[1])} H${q(b[0])} V${q(b[1])}`} fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={q(1 - reveal)} />
}
export function Oscillation({ x, size, opacity = 1 }: { x: number; size: number; opacity?: number }) {
  return <Particle x={x} y={0} width={size} height={size} opacity={opacity} />
}
