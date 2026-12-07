'use client'

import { useState } from 'react'
import type { Language } from '@/content/schema'

export function RootAnt({ language }: { language: Language }) {
  const [paused, setPaused] = useState(false)
  const [replay, setReplay] = useState(0)
  const fr = language === 'fr'
  return <figure className="historical-animation root-ant" data-paused={paused}>
    <svg key={replay} className="historical-animation-stage" viewBox="0 0 640 360" role="img" aria-label={fr ? 'Une fourmi à six pattes émerge des racines' : 'A six-legged ant emerges from the roots'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <g className="root-ant-roots" opacity=".55">
        <path d="M320 358V286L275 250L250 210M275 250L218 260L180 238M250 210L208 186M320 312L367 270L398 220M367 270L425 280L470 250M398 220L450 190M320 340L260 310L218 320M260 310L230 280M320 350L390 316L435 330M390 316L420 298" />
        <path d="M218 260L190 284M208 186L180 182M425 280L460 300M450 190L473 164M218 320L182 312M435 330L468 320" />
      </g>
      <g className="root-ant-emergence">
        <g className="root-ant-body">
          {/* Three pairs of legs attach to the thorax, below the head. */}
          {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
            <path className="root-ant-leg root-ant-leg--front" d="M9 0L32 -17L42 -38" />
            <path className="root-ant-leg root-ant-leg--middle" d="M10 10L37 9L52 28" />
            <path className="root-ant-leg root-ant-leg--back" d="M8 20L30 39L39 66" />
          </g>)}
          <ellipse cx="0" cy="55" rx="19" ry="28" fill="var(--background)" />
          <path d="M-16 45Q0 51 16 45M-18 55Q0 62 18 55" />
          <ellipse cx="0" cy="10" rx="10" ry="20" fill="var(--background)" />
          <ellipse cx="0" cy="-31" rx="17" ry="20" fill="var(--background)" />
          <path d="M-10 -47L-24 -64L-40 -68M10 -47L24 -64L40 -68M-6 -50L-4 -56M6 -50L4 -56" />
          <circle cx="-10" cy="-35" r="2" fill="currentColor" /><circle cx="10" cy="-35" r="2" fill="currentColor" />
        </g>
      </g>
    </svg>
    <div className="historical-animation-controls">
      <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? (fr ? 'Reprendre' : 'Resume') : 'Pause'}</button>
      <button type="button" onClick={() => { setReplay(value => value + 1); setPaused(false) }}>{fr ? 'Rejouer' : 'Replay'}</button>
    </div>
  </figure>
}
