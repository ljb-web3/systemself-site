'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { content } from '@/content'
import type { Experiment, HistoryEvent, FieldId, Language } from '@/content/schema'
import { ui } from '@/i18n/ui'
import { Terminal } from '../Terminal'
import { EditorialText, ExperimentDetails, HistoryDetails, ExplorationMattersContent } from '../EditorialContent'
import { missionConfig } from './missionConfig'
import { HistoricalAnimation } from '../HistoricalAnimation'
import { historicalScenes } from '../history/animationConfig'
import { ContentView } from '../ContentView'

export function TreeConsultation({ field, experiment, event, previewId, language, closing = false, onClose }: { field?: FieldId | 'mission' | 'actions' | 'subjects'; experiment?: Experiment; event?: HistoryEvent; previewId?: string; language: Language; closing?: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [characters, setCharacters] = useState(0)
  const entry = field ? content.find(item => item.id === field)! : undefined
  const fullPage = field === 'mission' || field === 'actions'
  const title = field === 'mission' ? 'MISSION' : event?.copy[language].title ?? entry?.copy[language].title ?? experiment?.copy[language].title ?? (language === 'fr' ? 'Expérimentation à documenter' : 'Experiment to be documented')
  const historyCopy = event ? historicalScenes[event.id as keyof typeof historicalScenes]?.[language] ?? '' : ''

  useEffect(() => {
    if (!event) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCharacters(historyCopy.length); return }
    const timer = window.setInterval(() => setCharacters(count => {
      if (count >= historyCopy.length) { window.clearInterval(timer); return count }
      return count + 1
    }), 34)
    return () => window.clearInterval(timer)
  }, [event, historyCopy])

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const trigger = document.activeElement as HTMLElement | null
    const scrollX = window.scrollX
    const scrollY = window.scrollY
    const body = document.body
    const previous = { position: body.style.position, top: body.style.top, left: body.style.left, right: body.style.right, width: body.style.width, overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    const padding = Number.parseFloat(getComputedStyle(body).paddingRight) || 0
    Object.assign(body.style, { position: 'fixed', top: `-${scrollY}px`, left: `-${scrollX}px`, right: '0', width: '100%', overflow: 'hidden', paddingRight: `${padding + scrollbar}px` })
    // Native modal dialogs isolate the background and contain keyboard focus.
    element.showModal()
    closeButton.current?.focus({ preventScroll: true })
    return () => {
      element.close()
      Object.assign(body.style, previous)
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(<dialog ref={dialog} className={`tree-consultation${event ? ' tree-consultation--history' : fullPage ? ' tree-consultation--page' : ''}`} aria-modal="true" aria-label={event ? `${event.year}: ${title}` : fullPage ? entry?.copy[language].title : undefined} aria-labelledby={event || fullPage ? undefined : 'tree-consultation-title'} lang={language} data-content-id={field ?? event?.id ?? experiment?.id ?? previewId} data-animated={field === 'subjects'} data-closing={closing} style={{ '--mission-terminal-fade': `${missionConfig.terminalFadeMs}ms`, '--mission-backdrop-blur': `${missionConfig.backdropBlurPx}px` } as CSSProperties} onCancel={event => { event.preventDefault(); onClose() }}>
    <button ref={closeButton} type="button" className="tree-consultation-close" onClick={onClose} aria-label={language === 'fr' ? 'Fermer la consultation' : 'Close content'}>×</button>
    {fullPage ? <ContentView id={field!} animatedTitle onBack={onClose} /> : event ? <div className="history-overlay-content">
      <span className="history-overlay-year">{event.year}</span>
      <p className="history-overlay-paragraph" aria-label={historyCopy}>{historyCopy.slice(0, characters)}<span className="history-overlay-cursor" aria-hidden="true">_</span></p>
      <HistoricalAnimation eventId={event.id} language={language} />
    </div> : <Terminal title={title.toUpperCase()} titleId="tree-consultation-title">
      {entry && <><EditorialText entry={entry} language={language} />
        {field !== 'subjects' && !entry.copy[language].paragraphs?.length && <p className="tree-consultation-pending">{ui[language].textPending}</p>}</>}
      {field === 'subjects' && <ExplorationMattersContent language={language} />}
      {experiment && <ExperimentDetails experiment={experiment} language={language} />}
      {previewId && <p className="tree-consultation-pending">{ui[language].experimentsPending}</p>}
    </Terminal>}
  </dialog>, document.body)
}
