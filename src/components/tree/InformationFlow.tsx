'use client'

import { useEffect, useRef } from 'react'
import { informationFlowConfig as config } from './informationFlowConfig'

type Point = { x: number; y: number }
type Segment = { path: SVGPathElement; a: Point; b: Point; start: number; length: number; cuts: number[] }
type Edge = { id: string; path: SVGPathElement; a: string; b: string; from: number; to: number; length: number }
type Node = { point: Point; edges: number[]; flashUntil: number }
type Graph = { nodes: Map<string, Node>; edges: Edge[]; origins: number[] }
type Signal = { edge: number; direction: 1 | -1; distance: number; speed: number; radius: number; opacity: number; hops: number; life: number }

const key = (point: Point) => `${Math.round(point.x * 100) / 100},${Math.round(point.y * 100) / 100}`
const mix = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x
const subtract = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y })
const random = (min: number, max: number) => min + Math.random() * (max - min)

// Every tree path uses absolute M/L commands. Distances stay in the original path's
// coordinate system, so getPointAtLength also works across its separate subpaths.
function segmentsOf(path: SVGPathElement): Segment[] {
  const tokens = path.getAttribute('d')?.match(/[ML]|-?\d+(?:\.\d+)?/g) ?? []
  const segments: Segment[] = []
  let cursor: Point | null = null
  let command = 'M'
  let distance = 0
  for (let index = 0; index < tokens.length;) {
    if (tokens[index] === 'M' || tokens[index] === 'L') { command = tokens[index++]; continue }
    const point = { x: Number(tokens[index++]), y: Number(tokens[index++]) }
    if (cursor && command === 'L') {
      const length = Math.hypot(point.x - cursor.x, point.y - cursor.y)
      if (length > 0) segments.push({ path, a: cursor, b: point, start: distance, length, cuts: [0, 1] })
      distance += length
    }
    cursor = point
    if (command === 'M') command = 'L'
  }
  return segments
}

function intersect(first: Segment, second: Segment): [number, number] | null {
  const r = subtract(first.b, first.a)
  const s = subtract(second.b, second.a)
  const denominator = cross(r, s)
  if (Math.abs(denominator) < 0.00001) return null
  const offset = subtract(second.a, first.a)
  const t = cross(offset, s) / denominator
  const u = cross(offset, r) / denominator
  return t >= -0.0001 && t <= 1.0001 && u >= -0.0001 && u <= 1.0001
    ? [Math.max(0, Math.min(1, t)), Math.max(0, Math.min(1, u))]
    : null
}

function buildGraph(svg: SVGSVGElement): Graph {
  const paths = Array.from(svg.querySelectorAll<SVGPathElement>('#tree-roots path.tree-path, #tree-trunk path.tree-path, #tree-branches path.tree-path'))
    .filter(path => path.id !== 'trunk-interior' && getComputedStyle(path).display !== 'none')
  const segments = paths.flatMap(segmentsOf)
  for (let i = 0; i < segments.length; i++) {
    for (let j = i + 1; j < segments.length; j++) {
      const crossing = intersect(segments[i], segments[j])
      if (crossing) { segments[i].cuts.push(crossing[0]); segments[j].cuts.push(crossing[1]) }
    }
  }
  const nodes = new Map<string, Node>()
  const edges: Edge[] = []
  const origins: number[] = []
  for (const segment of segments) {
    const cuts = [...new Set(segment.cuts.map(value => Math.round(value * 10000) / 10000))].sort((a, b) => a - b)
    for (let i = 1; i < cuts.length; i++) {
      const start = cuts[i - 1]
      const end = cuts[i]
      if ((end - start) * segment.length < 0.5) continue
      const aPoint = mix(segment.a, segment.b, start)
      const bPoint = mix(segment.a, segment.b, end)
      const a = key(aPoint)
      const b = key(bPoint)
      if (!nodes.has(a)) nodes.set(a, { point: aPoint, edges: [], flashUntil: 0 })
      if (!nodes.has(b)) nodes.set(b, { point: bPoint, edges: [], flashUntil: 0 })
      const edgeIndex = edges.length
      edges.push({ id: segment.path.id, path: segment.path, a, b, from: segment.start + start * segment.length, to: segment.start + end * segment.length, length: (end - start) * segment.length })
      nodes.get(a)!.edges.push(edgeIndex)
      nodes.get(b)!.edges.push(edgeIndex)
      if (segment.path.id.startsWith('root-') || segment.path.id.startsWith('flow-') || segment.path.id.startsWith('branch-')) origins.push(edgeIndex)
    }
  }
  return { nodes, edges, origins }
}

function newSignal(graph: Graph, edgeIndex?: number, fromNode?: string, hops = 0): Signal | null {
  const index = edgeIndex ?? graph.origins[Math.floor(Math.random() * graph.origins.length)]
  const edge = graph.edges[index]
  if (!edge) return null
  const direction: 1 | -1 = fromNode ? (edge.a === fromNode ? 1 : -1) : Math.random() < 0.5 ? 1 : -1
  return { edge: index, direction, distance: 0, speed: random(config.speedMin, config.speedMax), radius: random(config.pulseRadiusMin, config.pulseRadiusMax), opacity: random(config.opacityMin, config.opacityMax), hops, life: random(5, 10) }
}

export function InformationFlow({ paused }: { paused: boolean }) {
  const layer = useRef<SVGGElement>(null)
  useEffect(() => {
    const group = layer.current
    const svg = group?.ownerSVGElement
    if (!group || !svg) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let graph = buildGraph(svg)
    let signals: Signal[] = []
    let frame = 0
    let previous = 0
    let nextSpawn = 0
    const ns = 'http://www.w3.org/2000/svg'
    const pulses = Array.from({ length: config.maxSignals }, (_, index) => {
      const element = document.createElementNS(ns, 'circle')
      element.setAttribute('id', `information-signal-${String(index + 1).padStart(2, '0')}`)
      element.setAttribute('class', 'information-signal')
      group.appendChild(element)
      return element
    })
    const junctionLayer = document.createElementNS(ns, 'g')
    junctionLayer.setAttribute('id', 'information-junctions')
    group.appendChild(junctionLayer)
    let junctions = new Map<string, SVGCircleElement>()
    const drawJunctions = () => {
      junctionLayer.replaceChildren()
      junctions = new Map()
      for (const [id, node] of graph.nodes) {
        if (node.edges.length < 3) continue
        const element = document.createElementNS(ns, 'circle')
        element.setAttribute('class', 'information-junction')
        element.setAttribute('cx', String(node.point.x))
        element.setAttribute('cy', String(node.point.y))
        element.setAttribute('r', String(config.junctionRadius))
        junctionLayer.appendChild(element)
        junctions.set(id, element)
      }
    }
    drawJunctions()
    const rebuild = () => { graph = buildGraph(svg); signals = []; drawJunctions(); nextSpawn = 0 }
    svg.addEventListener('tree-geometry-settled', rebuild)
    const media = window.matchMedia('(max-width: 900px)')
    media.addEventListener('change', rebuild)
    for (let index = 0; index < config.initialSignals; index++) {
      const signal = newSignal(graph)
      if (signal) { signal.distance = Math.random() * graph.edges[signal.edge].length; signals.push(signal) }
    }
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (document.hidden || reduced.matches || paused) { previous = now; pulses.forEach(pulse => pulse.style.opacity = '0'); return }
      if (now - previous < config.preferredFrameMs) return
      const dt = Math.min((now - (previous || now)) / 1000, 0.08)
      previous = now
      if (now >= nextSpawn && signals.length < config.maxSignals) {
        const signal = newSignal(graph)
        if (signal) signals.push(signal)
        nextSpawn = now + config.spawnIntervalMs + random(0, config.spawnVariationMs)
      }
      const additions: Signal[] = []
      signals = signals.filter(signal => {
        signal.distance += signal.speed * dt
        signal.life -= dt
        const edge = graph.edges[signal.edge]
        if (!edge || signal.life <= 0 || signal.hops >= config.maxHops) return false
        if (signal.distance < edge.length) return true
        const nodeId = signal.direction === 1 ? edge.b : edge.a
        const node = graph.nodes.get(nodeId)
        if (!node) return false
        node.flashUntil = now + config.junctionFlashMs
        const available = node.edges.filter(index => index !== signal.edge)
        if (!available.length) return false
        const choice = available[Math.floor(Math.random() * available.length)]
        if (available.length > 1 && Math.random() < config.splitChance && signals.length + additions.length < config.maxSignals) {
          const alternate = available.filter(index => index !== choice)
          const split = newSignal(graph, alternate[Math.floor(Math.random() * alternate.length)], nodeId, signal.hops + 1)
          if (split) additions.push(split)
        }
        signal.edge = choice
        signal.direction = graph.edges[choice].a === nodeId ? 1 : -1
        signal.distance = Math.min(signal.distance - edge.length, graph.edges[choice].length)
        signal.hops++
        return true
      })
      signals.push(...additions)
      pulses.forEach((pulse, index) => {
        const signal = signals[index]
        if (!signal) { pulse.style.opacity = '0'; return }
        const edge = graph.edges[signal.edge]
        const distance = signal.direction === 1 ? edge.from + signal.distance : edge.to - signal.distance
        const point = edge.path.getPointAtLength(Math.max(0, Math.min(edge.path.getTotalLength(), distance)))
        const fade = Math.min(1, signal.distance / config.fadeDistance, signal.life)
        pulse.setAttribute('cx', String(point.x))
        pulse.setAttribute('cy', String(point.y))
        pulse.setAttribute('r', String(signal.radius))
        pulse.style.opacity = String(Math.max(0, signal.opacity * fade))
      })
      for (const [id, element] of junctions) {
        const remaining = (graph.nodes.get(id)?.flashUntil ?? 0) - now
        element.style.opacity = String(Math.max(0, remaining / config.junctionFlashMs) * 0.7)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', rebuild); svg.removeEventListener('tree-geometry-settled', rebuild); pulses.forEach(pulse => pulse.remove()); junctionLayer.remove() }
  }, [paused])
  return <g id="information-flow" ref={layer} aria-hidden="true" />
}
