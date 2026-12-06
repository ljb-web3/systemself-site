'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { dynamicExperiments as experiments } from '@/content/dynamic'
import type { Experiment, Language } from '@/content/schema'
import { ExperimentLeaf, type LeafHandle, type LeafRegistration } from './ExperimentLeaf'
import { floatingLeavesConfig as config, leafLayout, leafPose } from './floatingLeavesConfig'

export function FloatingLeaves({ language, paused, onSelect, items = experiments }: { language: Language; paused: boolean; onSelect: (experiment: Experiment | undefined, id: string) => void; items?: readonly Experiment[] }) {
  const group = useRef<SVGGElement>(null)
  const handles = useRef(new Map<string, LeafHandle>())
  const [viewport, setViewport] = useState({ width: 1200, pixelScale: 1 })
  const [page, setPage] = useState(0)
  const register: LeafRegistration = useCallback((id, handle) => { if (handle) handles.current.set(id, handle); else handles.current.delete(id) }, [])
  const capacity = viewport.width < 700 ? config.maximumMobileLeaves : config.maximumDesktopLeaves
  const pages = Math.max(1, Math.ceil(items.length / capacity))
  const currentPage = Math.min(page, pages - 1)
  const published = items.slice(currentPage * capacity, (currentPage + 1) * capacity)
  const entries = items.length ? published.map(experiment => ({ id: `experiment-leaf-${experiment.id}`, experiment })) : Array.from({ length: config.previewCount }, (_, index) => ({ id: `preview-leaf-${index + 1}`, experiment: undefined }))

  useEffect(() => {
    const svg = group.current?.ownerSVGElement
    const container = svg?.parentElement
    if (!svg || !container) return
    const resize = () => {
      const rect = svg.getBoundingClientRect()
      if (!rect.width) return
      const pixelScale = 1200 / rect.width
      const width = Math.min(rect.width, container.clientWidth) * pixelScale
      setViewport(previous => previous.width === width && previous.pixelScale === pixelScale ? previous : { width, pixelScale })
    }
    const observer = new ResizeObserver(resize)
    observer.observe(container)
    resize()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let visible = true
    const paint = (handle: LeafHandle, fixed = false) => {
      const pose = leafPose(fixed ? handle.layout.phase : handle.progress, handle.layout)
      handle.node.setAttribute('transform', `translate(${pose.x} ${pose.y})`)
      handle.node.setAttribute('opacity', String(fixed || handle.hovered || handle.focused ? 1 : pose.opacity))
      handle.node.querySelector('.experiment-leaf-orientation')?.setAttribute('transform', `rotate(${pose.rotation})`)
    }
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, .05) : 0
      last = now
      for (const handle of handles.current.values()) {
        const keyboardFocused = handle.node.classList.contains('tree-keyboard-target')
        const target = handle.hovered || handle.focused || keyboardFocused ? 0 : 1
        handle.speed = target === 0 ? 0 : handle.speed + (target - handle.speed) * Math.min(1, dt / config.stabilizationSeconds * 3)
        if (target === 0 && handle.speed < .002) handle.speed = 0
        handle.progress += dt / handle.layout.duration * handle.speed
        paint(handle)
      }
      frame = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (media.matches) for (const handle of handles.current.values()) paint(handle, true)
      if (!document.hidden && visible && !paused && !media.matches) frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    if (group.current) observer.observe(group.current)
    document.addEventListener('visibilitychange', update)
    media.addEventListener('change', update)
    update()
    return () => { cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', update); media.removeEventListener('change', update) }
  }, [paused, viewport, currentPage, language, items])

  return <g id="tree-floating-leaves" ref={group}>
    {entries.map((entry, index) => <ExperimentLeaf key={entry.id} {...entry} language={language} layout={leafLayout(entry.id, index, entries.length, viewport.width, viewport.pixelScale)} register={register} onSelect={onSelect} />)}
    {pages > 1 && <foreignObject x={(1200 - viewport.width) / 2 + 12} y="590" width={viewport.width - 24} height="50"><div className="tree-leaf-pagination">
      <button type="button" tabIndex={-1} disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)} aria-label={language === 'fr' ? 'Feuilles précédentes' : 'Previous leaves'}>←</button>
      <span aria-live="polite">{currentPage + 1} / {pages}</span>
      <button type="button" tabIndex={-1} disabled={currentPage + 1 === pages} onClick={() => setPage(currentPage + 1)} aria-label={language === 'fr' ? 'Feuilles suivantes' : 'Next leaves'}>→</button>
    </div></foreignObject>}
  </g>
}
