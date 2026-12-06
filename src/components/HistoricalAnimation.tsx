'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { Language } from '@/content/schema'
import { animationConfig as c, historicalScenes } from './history/animationConfig'
import { HistoricalScene } from './history/HistoricalScene'

export function HistoricalAnimation({ eventId, language = 'fr' }: { eventId: string; language?: Language }) {
  const scene = historicalScenes[eventId as keyof typeof historicalScenes]
  return scene ? <AnimationPlayer key={eventId} eventId={eventId} scene={scene} language={language} /> : null
}

function AnimationPlayer({ eventId, scene, language }: { eventId: string; scene: (typeof historicalScenes)[keyof typeof historicalScenes]; language: Language }) {
  const container = useRef<HTMLElement>(null)
  const clock = useRef(0)
  const [elapsed, setElapsed] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hidden, setHidden] = useState(true)
  const [reduced, setReduced] = useState<boolean | null>(null)
  const titleId = useId()
  const descriptionId = useId()
  const fr = language === 'fr'

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const motion = () => setReduced(media.matches)
    const visibility = () => setHidden(document.hidden)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .1 })
    if (container.current) observer.observe(container.current)
    media.addEventListener('change', motion)
    document.addEventListener('visibilitychange', visibility)
    motion()
    visibility()
    return () => { observer.disconnect(); media.removeEventListener('change', motion); document.removeEventListener('visibilitychange', visibility) }
  }, [])

  const running = visible && !hidden && !paused && reduced === false
  useEffect(() => {
    if (!running) return
    let frame = 0, last = 0, painted = 0
    const total = c.initialHold + c.transformation + c.finalHold + c.reset
    const tick = (now: number) => {
      if (last) clock.current = (clock.current + Math.min((now - last) / 1000, .1)) % total
      last = now
      if (now - painted >= 1000 / c.fps) { setElapsed(clock.current); painted = now }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running])

  const resetStart = c.initialHold + c.transformation + c.finalHold
  const resetting = elapsed >= resetStart
  const resetProgress = (elapsed - resetStart) / c.reset
  const progress = resetting ? (resetProgress < .5 ? 1 : 0) : Math.min(1, Math.max(0, (elapsed - c.initialHold) / c.transformation))
  const opacity = resetting ? Math.abs(resetProgress * 2 - 1) : 1
  const replay = () => { clock.current = 0; setElapsed(0); setPaused(false) }
  const staticLabels = fr ? ['État initial', 'Transformation', 'État final'] : ['Initial state', 'Transformation', 'Final state']

  return <figure ref={container} className="historical-animation" data-animation-event={eventId} data-running={running} data-reduced-motion={reduced === true}>
    <figcaption className="historical-animation-caption" id={titleId}>{fr ? 'Transformation du système' : 'System transformation'}</figcaption>
    <p className="historical-animation-description" id={descriptionId}>{scene[language]}</p>
    {reduced ? <div className="historical-animation-states" role="group" aria-labelledby={titleId} aria-describedby={descriptionId}>
      {[0, .5, 1].map((state, index) => <div key={state}><svg viewBox={`0 0 ${c.width} ${c.height}`} role="img" aria-label={staticLabels[index]} stroke="currentColor" strokeWidth={c.strokeWidth}><g transform={`translate(${c.width / 2} ${c.height / 2})`}><HistoricalScene scene={scene.scene} progress={state} /></g></svg><span>{staticLabels[index]}</span></div>)}
    </div> : <svg className="historical-animation-stage" viewBox={`0 0 ${c.width} ${c.height}`} role="img" aria-labelledby={titleId} aria-describedby={descriptionId} stroke="currentColor" strokeWidth={c.strokeWidth}>
      <g transform={`translate(${c.width / 2} ${c.height / 2})`} opacity={opacity}><HistoricalScene scene={scene.scene} progress={progress} /></g>
    </svg>}
    <div className="historical-animation-controls">
      {reduced ? <span>{fr ? 'Mouvement réduit · trois états' : 'Reduced motion · three states'}</span> : <>
        <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{fr ? (paused ? 'Reprendre' : 'Pause') : (paused ? 'Resume' : 'Pause')}</button>
        <button type="button" onClick={replay}>{fr ? 'Rejouer' : 'Replay'}</button>
      </>}
    </div>
  </figure>
}
