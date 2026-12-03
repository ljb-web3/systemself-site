'use client'

import type { CSSProperties } from 'react'
import { content } from '@/content'
import type { Language } from '@/content/schema'
import { soilConfig as config, type SoilPhase } from './soilConfig'

// Deterministic distribution keeps server and client geometry identical.
const fraction = (index: number, salt: number) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return value - Math.floor(value)
}
const particles = Array.from({ length: config.particleCount }, (_, index) => ({
  id: `soil-particle-${index + 1}`,
  x: 8 + fraction(index, 1) * 1184,
  y: config.y + (fraction(index, 2) - .5) * (config.thickness - 10),
  size: config.particleSize * (.5 + fraction(index, 3)),
  dx: (fraction(index, 4) - .5) * config.dispersionAmplitude,
  dy: (fraction(index, 5) > .5 ? 1 : -1) * (20 + fraction(index, 6) * config.dispersionAmplitude),
  duration: config.driftSeconds * (.7 + fraction(index, 7)),
  delay: -fraction(index, 8) * config.driftSeconds,
  opacity: .25 + fraction(index, 9) * .55,
}))

export function TreeSoil({ language, phase, available, onSelect }: { language: Language; phase: SoilPhase; available: boolean; onSelect: () => void }) {
  const label = content.find(entry => entry.id === 'subjects')!.copy[language].title.toUpperCase()
  const style = {
    '--soil-opening': `${config.dispersionMs}ms`,
    '--soil-closing': `${config.recompositionMs}ms`,
    '--soil-drift': `${config.driftAmplitude}px`,
  } as CSSProperties
  return <g id="tree-soil" className="tree-soil" data-content-id="subjects" data-phase={phase} style={style}>
    <g className="soil-particles" aria-hidden="true">{particles.map((particle, index) => <g key={particle.id} id={particle.id} className="soil-particle-position" style={{ '--soil-dx': `${particle.dx}px`, '--soil-dy': `${particle.dy}px`, '--soil-opacity': particle.opacity } as CSSProperties}>
      <g className="soil-particle-drift" style={{ animationDuration: `${particle.duration}s`, animationDelay: `${particle.delay}s` }}>
        {index % 3 === 0 ? <path d={`M${particle.x} ${particle.y} h${particle.size * 3}`} /> : index % 3 === 1 ? <rect x={particle.x} y={particle.y} width={particle.size} height={particle.size} /> : <circle cx={particle.x} cy={particle.y} r={particle.size / 2} />}
      </g>
    </g>)}</g>
    <g id="soil-trigger" className="soil-trigger" role="button" tabIndex={available ? 0 : -1} aria-label={label} aria-haspopup="dialog" aria-disabled={!available} onClick={() => { if (available) onSelect() }} onKeyDown={event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); if (available) onSelect() }
    }}>
      <rect className="soil-hit-area" x="0" y={config.y - 24} width="1200" height="84" />
      <g className="soil-access" aria-hidden="true">
        <rect className="soil-access-square" x={config.squareX} y={config.y - config.squareSize / 2} width={config.squareSize} height={config.squareSize} />
        <text className="soil-access-label" x={config.labelX} y={config.labelY}>{label}</text>
      </g>
    </g>
  </g>
}
