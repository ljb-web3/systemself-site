'use client'

// Used only by check-floating-leaves.mjs in its temporary validation route.
import { useState } from 'react'
import type { Experiment } from '@/content/schema'
import { usePreferences } from '@/lib/preferences'
import { FloatingLeaves } from '@/components/tree/FloatingLeaves'

const fixtures: Experiment[] = Array.from({ length: 25 }, (_, index) => ({
  id: `validation-${index + 1}`, status: index % 2 ? 'completed' : 'active', fields: [],
  copy: { fr: { title: `Expérimentation de validation ${index + 1}` }, en: { title: `Validation experiment ${index + 1}` } },
}))

export default function LeafValidation() {
  const { language } = usePreferences()
  const [count, setCount] = useState(4)
  const [paused, setPaused] = useState(false)
  const [selected, setSelected] = useState('')
  return <>
    <label>Count <input id="validation-count" type="number" value={count} onChange={event => setCount(Number(event.target.value))} /></label>
    <button id="validation-pause" onClick={() => setPaused(value => !value)}>Pause</button>
    <output id="validation-selection">{selected}</output>
    <div className="cybernetic-tree"><svg viewBox="0 0 1200 1600" role="group" aria-label="Validation tree">
      <path d="M0 650 H1200" stroke="currentColor" />
      <FloatingLeaves items={fixtures.slice(0, count)} language={language} paused={paused} onSelect={experiment => { if (experiment) setSelected(experiment.id) }} />
    </svg></div>
  </>
}
