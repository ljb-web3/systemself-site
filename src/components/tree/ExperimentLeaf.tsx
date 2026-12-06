'use client'

import { useCallback, useEffect, useRef, useState, type RefCallback } from 'react'
import type { Experiment, Language } from '@/content/schema'
import { leafPose, type LeafLayout } from './floatingLeavesConfig'

export type LeafHandle = { node: SVGGElement; hovered: boolean; focused: boolean; progress: number; speed: number; layout: LeafLayout }
export type LeafRegistration = (id: string, handle: LeafHandle | null) => void

export function ExperimentLeaf({ id, experiment, language, layout, register, onSelect }: {
  id: string; experiment?: Experiment; language: Language; layout: LeafLayout
  register: LeafRegistration; onSelect: (experiment: Experiment | undefined, id: string) => void
}) {
  const handle = useRef<LeafHandle | null>(null)
  const latestLayout = useRef(layout)
  useEffect(() => { latestLayout.current = layout; if (handle.current) handle.current.layout = layout }, [layout])
  const [active, setActive] = useState(false)
  const title = experiment?.copy[language].title ?? (language === 'fr' ? 'Expérimentation à documenter' : 'Experiment to be documented')
  const initial = leafPose(layout.phase, layout)
  const bind: RefCallback<SVGGElement> = useCallback(node => {
    if (!node) { register(id, null); handle.current = null; return }
    const value = { node, hovered: false, focused: false, progress: latestLayout.current.phase, speed: 1, layout: latestLayout.current }
    handle.current = value
    register(id, value)
  }, [id, register])
  const activate = (kind: 'hovered' | 'focused', value: boolean) => {
    if (!handle.current) return
    handle.current[kind] = value
    if (value) handle.current.speed = 0
    if (value) handle.current.node.setAttribute('opacity', '1')
    setActive(handle.current.hovered || handle.current.focused)
  }
  return <g ref={bind} id={id} data-experiment-id={experiment?.id} data-preview={!experiment || undefined}
    className="experiment-leaf" transform={`translate(${initial.x} ${initial.y})`} opacity={initial.opacity}
    role="button" tabIndex={-1} aria-haspopup="dialog"
    aria-label={title}
    onPointerEnter={() => activate('hovered', true)} onPointerLeave={() => activate('hovered', false)}
    onFocus={() => activate('focused', true)} onBlur={() => activate('focused', false)}
    onClick={() => onSelect(experiment, id)}
    onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(experiment, id) } }}>
    <rect className="experiment-leaf-target" x={-layout.target / 2} y={-layout.target / 2} width={layout.target} height={layout.target} />
    <g className="experiment-leaf-orientation" transform={`rotate(${initial.rotation})`}>
      <g transform={`scale(${layout.scale})`}><g className="tree-leaf experiment-leaf-fragment">
        <path d="M-8 0 L0 -10 L8 0 L0 10 Z M0 -10 V10" /><circle r="1.5" />
      </g></g>
    </g>
    {active && <foreignObject x={layout.titleX} y={layout.target / 2 + 8} width={layout.titleWidth} height="110" className="experiment-leaf-title"><div>{title}</div></foreignObject>}
  </g>
}
