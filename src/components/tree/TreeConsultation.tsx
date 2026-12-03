'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { content } from '@/content'
import type { Experiment, FieldId, Language } from '@/content/schema'
import { ui } from '@/i18n/ui'
import { Terminal } from '../Terminal'
import { EditorialText, ExperimentDetails, ExplorationMattersContent } from '../EditorialContent'
import { missionConfig } from './missionConfig'

export function TreeConsultation({ field, experiment, previewId, language, closing = false, onClose }: { field?: FieldId | 'mission' | 'subjects'; experiment?: Experiment; previewId?: string; language: Language; closing?: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const entry = field ? content.find(item => item.id === field)! : undefined
  const title = field === 'mission' ? 'MISSION' : entry?.copy[language].title ?? experiment?.copy[language].title ?? (language === 'fr' ? 'Expérimentation à documenter' : 'Experiment to be documented')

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

  return createPortal(<dialog ref={dialog} className="tree-consultation" aria-modal="true" aria-labelledby="tree-consultation-title" lang={language} data-content-id={field ?? experiment?.id ?? previewId} data-animated={field === 'mission' || field === 'subjects'} data-closing={closing} style={{ '--mission-terminal-fade': `${missionConfig.terminalFadeMs}ms`, '--mission-backdrop-blur': `${missionConfig.backdropBlurPx}px` } as CSSProperties} onCancel={event => { event.preventDefault(); onClose() }}>
    <button ref={closeButton} type="button" className="tree-consultation-close" onClick={onClose} aria-label={language === 'fr' ? 'Fermer la consultation' : 'Close content'}>×</button>
    <Terminal title={title.toUpperCase()} titleId="tree-consultation-title">
      {entry && <><EditorialText entry={entry} language={language} />
        {field !== 'subjects' && !entry.copy[language].paragraphs?.length && <p className="tree-consultation-pending">{ui[language].textPending}</p>}</>}
      {field === 'subjects' && <ExplorationMattersContent language={language} />}
      {field === 'mission' && content.filter(item => item.id === 'communication' || item.id === 'connection').map(item => <section key={item.id} className="tree-mission-axis"><h2>{item.copy[language].title.toUpperCase()}</h2><EditorialText entry={item} language={language} /></section>)}
      {experiment && <ExperimentDetails experiment={experiment} language={language} />}
      {previewId && <p className="tree-consultation-pending">{ui[language].experimentsPending}</p>}
    </Terminal>
  </dialog>, document.body)
}
