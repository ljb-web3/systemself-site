'use client'

import { useEffect, useRef } from 'react'
import { createPowderSoil } from './powderSoil'
import { createDownwardBranchGrowth } from './downwardBranchGrowth'
import { createBranchReconnection, type BranchField } from './branchReconnection'

type Point = { x: number; y: number }
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => t * t * (3 - 2 * t)
const storageKey = 'system-self-tree-reconstruction'

function parsePath(d: string) {
  const tokens = d.match(/[MLHV]|-?\d+(?:\.\d+)?/g) || []
  const points: Point[] = []
  const commands: string[] = []
  let command = 'M', x = 0, y = 0
  for (let i = 0; i < tokens.length;) {
    if (/^[MLHV]$/.test(tokens[i])) { command = tokens[i++]; continue }
    if (command === 'H') x = +tokens[i++]
    else if (command === 'V') y = +tokens[i++]
    else { x = +tokens[i++]; y = +tokens[i++] }
    points.push({ x, y })
    commands.push(command === 'M' ? 'M' : 'L')
    if (command === 'M') command = 'L'
  }
  return { points, commands }
}

type ReconstructionOptions = { autoIntervalMs?: number; autoOnce?: boolean; growBranchesDown?: boolean; initialDelayMs?: number; fallLeavesAfterFlip?: boolean }

export function useTreeReconstruction(paused: boolean, { autoIntervalMs = 0, autoOnce = false, growBranchesDown = false, initialDelayMs, fallLeavesAfterFlip = false }: ReconstructionOptions = {}) {
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<(onComplete?: () => void) => void>(() => {})
  const reconnect = useRef<(field: BranchField, onComplete?: () => void) => void>(() => {})
  const stopped = useRef(paused)
  stopped.current = paused
  useEffect(() => {
    const container = root.current
    const svg = container?.querySelector('svg')
    if (!container || !svg) return
    const powder = createPowderSoil(svg)
    const growth = growBranchesDown ? createDownwardBranchGrowth(svg) : null
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('#tree-roots .tree-path, #tree-trunk .tree-path, #tree-branches .tree-path')).map(element => {
      const original = element.getAttribute('d') || ''
      return { element, original, ...parsePath(original) }
    })
    const feet = new Map(paths.filter(path => ['root-west', 'root-east', 'root-center-west', 'root-center-east'].includes(path.element.id)).map(path => {
      const tip = path.points[path.points.length - 1]
      return [`${tip.x},${tip.y}`, tip.x < 600 ? -1 : 1] as const
    }))
    const anchors = Array.from(svg.querySelectorAll<SVGGraphicsElement>('.tree-history-anchor, #mission-access, #actions-access, #concept-access, .tree-label--branch, #tree-static-leaves .tree-leaf')).map(element => {
      const transform = element.getAttribute('transform')
      const translation = transform?.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/)
      // Hidden responsive labels have an empty bounding box; their foreignObject
      // still has real SVG coordinates which remain valid across breakpoints.
      const object = element.matches('foreignObject') ? element as SVGForeignObjectElement : element.querySelector('foreignObject')
      const point = translation ? { x: +translation[1], y: +translation[2] } : object ? {
        x: object.x.baseVal.value + object.width.baseVal.value / 2,
        y: object.y.baseVal.value + object.height.baseVal.value / 2,
      } : { x: 600, y: 450 }
      // Concept follows Mission's displacement so it stays above it after a flip.
      if (element.id === 'concept-access') {
        const mission = svg.querySelector<SVGForeignObjectElement>('#mission-access')
        if (mission) {
          point.x = mission.x.baseVal.value + mission.width.baseVal.value / 2
          point.y = mission.y.baseVal.value + mission.height.baseVal.value / 2
        }
      }
      const trunkAttachments: Record<string, [Point, Point]> = {
        'concept-access': [{ x:535, y:375 }, { x:665, y:375 }],
        'mission-access': [{ x:550, y:440 }, { x:650, y:440 }],
        'actions-access': [{ x:545, y:510 }, { x:655, y:510 }],
      }
      return { element, point, transform, translate: element.style.translate, trunkAttachment: trunkAttachments[element.id],
        object, objectX: object?.getAttribute('x') || '0', objectY: object?.getAttribute('y') || '0',
        mobileOffset: element.style.getPropertyValue('--history-mobile-x') }
    })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = matchMedia('(max-width:700px)')
    let inverted = false
    if (!autoIntervalMs) try { inverted = sessionStorage.getItem(storageKey) === 'inverted' } catch {}
    let position = inverted ? 1 : 0
    let from = position
    let to = position
    let time = 0
    let frame = 0
    let last = 0
    let leafFallFrame = 0
    let leafFallTime = 0
    let leafFallLast = 0
    let leafFallProgress = 0
    let leafFallStarted = false
    let halfWidth = 570
    let startPoints = new Map<string, Point>()
    let source = { x: 600, y: 650 }
    const duration = autoIntervalMs ? Math.min(3.6, autoIntervalMs / 1000 * .8) : 3.6
    let onComplete: (() => void) | undefined
    const fallingLeaves = new Map(anchors.filter(a => a.element.classList.contains('tree-leaf')).map((anchor, index) => [`${anchor.point.x},${anchor.point.y}`, index] as const))
    const resize = () => {
      const bounds = svg.getBoundingClientRect()
      halfWidth = clamp(container.clientWidth / Math.max(1, bounds.width) * 600 - 4, 100, 596)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(container)
    resize()
    const destination = (point: Point): Point => {
      const leaf = fallingLeaves.get(`${point.x},${point.y}`)
      if (leaf !== undefined) return { x: 600 + (point.x - 600) / 600 * halfWidth, y: 1510 + leaf % 3 * 40 }
      const depth = Math.max(0, point.y - 650)
      const u = (point.x - 600) / 582
      const leg = Math.sin(Math.PI * clamp(depth / 980, 0, 1))
      const spread = u + Math.tanh(u * 3) * .65 * (1 - Math.min(1, Math.abs(u))) * leg
      const foot = feet.get(`${point.x},${point.y}`)
      return {
        x: foot ? 600 + foot * halfWidth : depth > 0 ? mix(point.x, 600 + clamp(spread, -1, 1) * halfWidth, clamp(depth / 100, 0, 1)) : point.x,
        y: point.y >= 650 ? 650 - depth * 640 / 980 : 650 + (650 - point.y) * 950 / 650,
      }
    }
    const move = (p: Point): Point => {
      if (fallLeavesAfterFlip && fallingLeaves.has(`${p.x},${p.y}`)) return p
      const target = destination(p)
      let weight = position
      if (from !== to) {
        // A spatial wave avoids flattening every strand at the soil at once.
        // Shared junctions use the same delay, preserving their connections.
        const delay = Math.min(.25, Math.hypot(p.x - source.x, p.y - source.y) / 5000)
        weight = ease(clamp((time / duration - delay) / (1 - delay), 0, 1))
        const start = startPoints.get(`${p.x},${p.y}`) || p
        const end = to === 1 ? target : p
        if (fallingLeaves.has(`${p.x},${p.y}`)) {
          const fall = to === 1 ? weight * weight : weight
          return { x: mix(start.x, end.x, weight), y: mix(start.y, end.y, fall) }
        }
        const depth = clamp((p.y - 650) / 300, 0, 1)
        const side = Math.tanh((p.x - 600) / 120)
        const lift = Math.sin(Math.PI * weight) * depth
        // Feet reach the edges first and stay planted while the knees unfold.
        const planted = feet.has(`${p.x},${p.y}`) && to === 1
        const travel = planted ? ease(clamp(weight / .72, 0, 1)) : weight
        return { x: mix(start.x, end.x, travel) + (planted ? 0 : side * 72 * lift), y: mix(start.y, end.y, travel) - 65 * lift }
      }
      return { x: mix(p.x, target.x, weight), y: mix(p.y, target.y, weight) }
    }
    const branchNetwork = createBranchReconnection(svg, move, () => position, () => stopped.current)
    reconnect.current = (field, onComplete) => branchNetwork.restructure(field, onComplete)
    const restoreAnchors = () => anchors.forEach(anchor => {
      if (anchor.transform === null) anchor.element.removeAttribute('transform')
      else anchor.element.setAttribute('transform', anchor.transform)
      anchor.element.style.translate = anchor.translate
      if (anchor.object && anchor.element.classList.contains('tree-label--branch')) {
        anchor.object.setAttribute('x', anchor.objectX)
        anchor.object.setAttribute('y', anchor.objectY)
      }
      if (anchor.mobileOffset) anchor.element.style.setProperty('--history-mobile-x', anchor.mobileOffset)
    })
    const paint = () => {
      container.dataset.treeInverted = String(inverted)
      powder.paint(position)
      for (const path of paths) {
        path.element.setAttribute('d', position === 0 && from === to ? path.original : path.points.map((p, index) => {
          const point = move(p)
          return `${path.commands[index]}${point.x.toFixed(2)} ${point.y.toFixed(2)}`
        }).join(' '))
      }
      if (position === 0 && from === to) restoreAnchors()
      else for (const anchor of anchors) {
        const moved = fallLeavesAfterFlip && anchor.element.classList.contains('tree-leaf') ? {
          x: mix(anchor.point.x, destination(anchor.point).x, leafFallProgress),
          y: mix(anchor.point.y, destination(anchor.point).y, leafFallProgress),
        } : move(anchor.point)
        if (anchor.element.classList.contains('tree-label--branch')) {
          anchor.object?.setAttribute('x', String(parseFloat(anchor.objectX) + moved.x - anchor.point.x))
          anchor.object?.setAttribute('y', String(parseFloat(anchor.objectY) + moved.y - anchor.point.y))
        } else {
          anchor.element.setAttribute('transform', `translate(${moved.x - anchor.point.x} ${moved.y - anchor.point.y}) ${anchor.transform || ''}`)
        }
        if (anchor.mobileOffset) anchor.element.style.setProperty('--history-mobile-x', `${parseFloat(anchor.mobileOffset) * (1 - position)}px`)
      }
      // Recenter the label boxes themselves, rather than preserving their old offsets.
      // Apply in both settled states as well as throughout the transition.
      if (mobile.matches) for (const anchor of anchors) {
        if (!anchor.trunkAttachment || !anchor.object) continue
        const [left, right] = anchor.trunkAttachment.map(move)
        const originalX = parseFloat(anchor.objectX) + anchor.object.width.baseVal.value / 2
        const originalY = parseFloat(anchor.objectY) + anchor.object.height.baseVal.value / 2
        anchor.element.setAttribute('transform', `translate(${(left.x + right.x) / 2 - originalX} ${(left.y + right.y) / 2 - originalY}) ${anchor.transform || ''}`)
      }
      branchNetwork.paint()
    }
    const fallLeaves = (now: number) => {
      if (document.hidden || stopped.current || document.documentElement.dataset.motion === 'off') {
        leafFallLast = now
        leafFallFrame = requestAnimationFrame(fallLeaves)
        return
      }
      leafFallTime += Math.min((now - (leafFallLast || now)) / 1000, .06)
      leafFallLast = now
      leafFallProgress = reduced.matches ? 1 : ease(clamp(leafFallTime / 2.4, 0, 1)) ** 2
      paint()
      if (leafFallProgress < 1) leafFallFrame = requestAnimationFrame(fallLeaves)
      else leafFallFrame = 0
    }
    const finish = () => {
      position = from = to
      container.dataset.treeReconstructing = 'false'
      paint()
      svg.dispatchEvent(new Event('tree-geometry-settled'))
      if (position === 1) growth?.start()
      if (position === 1 && fallLeavesAfterFlip && !leafFallStarted) {
        leafFallStarted = true
        leafFallFrame = requestAnimationFrame(fallLeaves)
      }
      const completed = onComplete
      onComplete = undefined
      completed?.()
    }
    const tick = (now: number) => {
      if (document.hidden || stopped.current) { last = now; frame = requestAnimationFrame(tick); return }
      time += Math.min((now - (last || now)) / 1000, .06)
      last = now
      position = mix(from, to, ease(clamp(time / duration, 0, 1)))
      if (time >= duration) { finish(); frame = 0; return }
      paint()
      frame = requestAnimationFrame(tick)
    }
    toggle.current = (completed) => {
      if (stopped.current) { completed?.(); return }
      onComplete = completed
      // Capture the actual intermediate geometry before reversing a rapid click.
      const current = new Map<string, Point>()
      for (const p of [...paths.flatMap(path => path.points), ...anchors.map(a => a.point)]) current.set(`${p.x},${p.y}`, move(p))
      startPoints = current
      if (frame) cancelAnimationFrame(frame)
      inverted = !inverted
      from = position
      to = inverted ? 1 : 0
      time = last = 0
      const focused = container.querySelector('.tree-keyboard-target')
      source = anchors.find(a => a.element === focused)?.point || { x: 600, y: 650 }
      if (!autoIntervalMs) try { sessionStorage.setItem(storageKey, inverted ? 'inverted' : 'original') } catch {}
      container.dataset.treeReconstructing = 'true'
      if (reduced.matches) finish()
      else frame = requestAnimationFrame(tick)
    }
    const onResize = () => { resize(); paint(); if (from === to) svg.dispatchEvent(new Event('tree-geometry-settled')) }
    window.addEventListener('resize', onResize)
    paint()
    svg.dispatchEvent(new Event('tree-geometry-settled'))
    let autoTimer: number | undefined
    let automaticRan = false
    let inView = true
    const updateAutomatic = () => {
      if (autoTimer !== undefined) window.clearInterval(autoTimer)
      autoTimer = undefined
      if (!autoIntervalMs || autoOnce && automaticRan) return
      const motionOff = document.documentElement.dataset.motion === 'off'
      if (reduced.matches || motionOff) {
        if (frame) { cancelAnimationFrame(frame); frame = 0; finish() }
        return
      }
      if (document.hidden || !inView) return
      const activate = () => {
        if (stopped.current) return
        if (autoOnce) {
          automaticRan = true
          window.clearInterval(autoTimer)
          autoTimer = undefined
        }
        toggle.current()
      }
      autoTimer = autoOnce ? window.setTimeout(activate, initialDelayMs ?? autoIntervalMs) : window.setInterval(activate, autoIntervalMs)
    }
    const visibility = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; updateAutomatic() })
    const motionPreference = new MutationObserver(updateAutomatic)
    if (autoIntervalMs) {
      visibility.observe(container)
      motionPreference.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
      document.addEventListener('visibilitychange', updateAutomatic)
      reduced.addEventListener('change', updateAutomatic)
      updateAutomatic()
    }
    return () => {
      if (autoTimer !== undefined) window.clearInterval(autoTimer)
      visibility.disconnect()
      motionPreference.disconnect()
      document.removeEventListener('visibilitychange', updateAutomatic)
      reduced.removeEventListener('change', updateAutomatic)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(leafFallFrame)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      paths.forEach(path => path.element.setAttribute('d', path.original))
      powder.destroy()
      growth?.destroy()
      branchNetwork.destroy()
      restoreAnchors()
      delete container.dataset.treeInverted
      delete container.dataset.treeReconstructing
    }
  }, [autoIntervalMs, autoOnce, growBranchesDown, initialDelayMs, fallLeavesAfterFlip])
  return { root, toggle: (onComplete?: () => void) => toggle.current(onComplete), reconnectBranches: (field: BranchField, onComplete?: () => void) => reconnect.current(field, onComplete) }
}
