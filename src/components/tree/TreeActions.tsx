import type { CSSProperties } from 'react'

export const actionsConfig = { durationMs: 2800, drops: 32, fallMs: 720 } as const

export function TreeActions({ watering, available, onSelect }: { watering: boolean; available: boolean; onSelect: () => void }) {
  return <g id="tree-actions">
    <foreignObject id="actions-access" x="480" y="490" width="190" height="54">
      <button id="actions-trigger" type="button" tabIndex={-1} className="mission-trigger actions-trigger" disabled={!available} aria-haspopup="dialog" onClick={onSelect}>
        <span className="mission-square" aria-hidden="true" /><span className="mission-label">ACTIONS</span>
      </button>
    </foreignObject>
    {watering && <g className="actions-rain" aria-hidden="true">{Array.from({ length: actionsConfig.drops }, (_, i) => <g key={i} style={{ '--rain-delay': `${(i % 8) * 80}ms`, '--rain-duration': `${actionsConfig.fallMs}ms` } as CSSProperties}>
      <path d={`M${450 + (i * 47) % 300} 0 v${12 + i % 4 * 3}`} className="actions-drop" />
    </g>)}</g>}
  </g>
}
