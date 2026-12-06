type Point = { x: number; y: number }
export type BranchField = 'art' | 'emc' | 'technology'
type Projection = (point: Point) => Point
const key = (p: Point) => `${p.x},${p.y}`
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (n: number) => Math.max(0, Math.min(1, n))
const ease = (n: number) => n * n * (3 - 2 * n)
type Link = { element: SVGPathElement; a: Point; b: Point; progress: number; from: number; to: number }

/** Local branch rewiring preserves the tree's current up/down orientation. */
export function createBranchReconnection(svg: SVGSVGElement, project: Projection, orientation: () => number, paused: () => boolean) {
  const crown = svg.querySelector('#tree-branches')!
  const paths = Array.from(crown.querySelectorAll<SVGPathElement>('.tree-path')).map(element => {
    const original = element.getAttribute('d') || ''
    const matches = [...original.matchAll(/([ML])\s*(-?[\d.]+)\s+(-?[\d.]+)/g)]
    return { element, original, commands: matches.map(m => m[1]), points: matches.map(m => ({ x: +m[2], y: +m[3] })) }
  })
  const labels = Array.from(crown.querySelectorAll<SVGForeignObjectElement>('.tree-label--branch foreignObject')).map(element => ({
    element, x: element.getAttribute('x') || '0', y: element.getAttribute('y') || '0',
    point: { x: element.x.baseVal.value + element.width.baseVal.value / 2, y: element.y.baseVal.value + element.height.baseVal.value / 2 },
  }))
  const points = new Map([...paths.flatMap(p => p.points), ...labels.map(l => l.point)].map(p => [key(p), p]))
  let offsets = new Map<string, Point>()
  let links: Link[] = []
  let layer: SVGGElement | null = null
  let frame = 0
  let version = 0
  let elapsed = 0
  let last = 0
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const transformed = (p: Point) => {
    const base = project(p)
    const offset = offsets.get(key(p)) || { x: 0, y: 0 }
    return { x: base.x + offset.x, y: base.y + offset.y * mix(1, -950 / 650, orientation()) }
  }
  const paint = () => {
    if (!version) return
    for (const path of paths) path.element.setAttribute('d', path.points.map((p, index) => {
      const moved = transformed(p)
      return `${path.commands[index]}${moved.x.toFixed(2)} ${moved.y.toFixed(2)}`
    }).join(' '))
    for (const label of labels) {
      const moved = transformed(label.point)
      label.element.setAttribute('x', String(Number(label.x) + moved.x - label.point.x))
      label.element.setAttribute('y', String(Number(label.y) + moved.y - label.point.y))
    }
    for (const link of links) {
      const a = transformed(link.a), b = transformed(link.b)
      const bend = { x: mix(a.x, b.x, .5), y: mix(a.y, b.y, .5) + (a.x < b.x ? -32 : 32) }
      const segments = [a, bend, b]
      let remaining = (Math.hypot(bend.x - a.x, bend.y - a.y) + Math.hypot(b.x - bend.x, b.y - bend.y)) * link.progress
      const visible = [a]
      for (let i = 1; i < segments.length && remaining > 0; i++) {
        const start = segments[i - 1], end = segments[i]
        const length = Math.hypot(end.x - start.x, end.y - start.y)
        const t = Math.min(1, remaining / Math.max(.001, length))
        visible.push({ x: mix(start.x, end.x, t), y: mix(start.y, end.y, t) })
        remaining -= length
      }
      link.element.setAttribute('d', visible.map((p, index) => `${index ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' '))
    }
  }
  return {
    paint,
    restructure(field: BranchField, onComplete?: () => void) {
      if (paused() || document.documentElement.dataset.motion === 'off') { onComplete?.(); return }
      cancelAnimationFrame(frame)
      version++
      const phase = version * .95 + (field === 'art' ? 0 : field === 'emc' ? 1.4 : 2.8)
      const start = new Map(offsets)
      const targets = new Map([...points].map(([id, p]) => {
        // Keep all three attachment points and the EMC trunk link fixed.
        const attachment = p.y >= 300 || Math.abs(p.x - 600) < 70 && p.y >= 235
        const envelope = attachment ? 0 : clamp((310 - p.y) / 140)
        return [id, {
          x: Math.sin(p.y / 78 + phase) * 44 * envelope,
          y: Math.sin(p.x / 135 - phase * .7) * 38 * envelope,
        }] as const
      }))
      if (!layer) {
        layer = document.createElementNS('http://www.w3.org/2000/svg', 'g')
        layer.id = 'tree-branch-network'
        layer.setAttribute('aria-hidden', 'true')
        layer.style.pointerEvents = 'none'
        crown.appendChild(layer)
      }
      links.sort((a, b) => b.progress - a.progress)
      links.splice(3).forEach(link => link.element.remove())
      links.forEach(link => { link.from = link.progress; link.to = 0 })
      const pairs = version % 2 ? [
        [{ x: 390, y: 260 }, { x: 565, y: 120 }],
        [{ x: 635, y: 110 }, { x: 810, y: 260 }],
      ] : [
        [{ x: 280, y: 145 }, { x: 600, y: 170 }],
        [{ x: 700, y: 90 }, { x: 920, y: 145 }],
        [{ x: 320, y: 210 }, { x: 880, y: 210 }],
      ]
      pairs.forEach(([a, b], index) => {
        const element = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        element.id = `branch-network-${version}-${index}`
        // Full monochrome strokes, matching the existing secondary branches.
        element.setAttribute('class', 'tree-path tree-path--secondary')
        layer!.appendChild(element)
        links.push({ element, a, b, progress: 0, from: 0, to: 1 })
      })
      elapsed = last = 0
      svg.parentElement?.setAttribute('data-branch-restructuring', 'true')
      const tick = (now: number) => {
        if (document.hidden || paused()) { last = now; frame = requestAnimationFrame(tick); return }
        elapsed += Math.min((now - (last || now)) / 1000, .06)
        last = now
        const t = reduced.matches ? 1 : ease(clamp(elapsed / 2.4))
        offsets = new Map([...targets].map(([id, target]) => {
          const a = start.get(id) || { x: 0, y: 0 }
          return [id, { x: mix(a.x, target.x, t), y: mix(a.y, target.y, t) }]
        }))
        links.forEach(link => { link.progress = mix(link.from, link.to, t) })
        paint()
        if (t < 1) { frame = requestAnimationFrame(tick); return }
        links = links.filter(link => { if (!link.to) link.element.remove(); return !!link.to })
        frame = 0
        svg.parentElement?.setAttribute('data-branch-restructuring', 'false')
        svg.dispatchEvent(new Event('tree-geometry-settled'))
        onComplete?.()
      }
      frame = requestAnimationFrame(tick)
    },
    destroy() {
      cancelAnimationFrame(frame)
      layer?.remove()
      paths.forEach(path => path.element.setAttribute('d', path.original))
      labels.forEach(label => { label.element.setAttribute('x', label.x); label.element.setAttribute('y', label.y) })
      svg.parentElement?.removeAttribute('data-branch-restructuring')
    },
  }
}
