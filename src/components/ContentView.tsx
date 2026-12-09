'use client'

import Link from 'next/link'
import { BrandText } from './BrandText'
import { TypedText } from './TypedText'
import { actionSections, approachIds, content, experiments, historyEvents } from '@/content'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { EditorialText, ExperimentChronology, ExperimentDetails, ExplorationSubjects, HistoryDetails, HistoryTimeline } from './EditorialContent'
import { ContactTransmission } from './contact/ContactTransmission'
import { StaticContentView, StaticDescriptionsRedirect } from './StaticContentView'
import { staticContent, type StaticContentId } from '@/content/static'

export function ContentView({ id, kind = 'content', animatedTitle = false, onBack }: { id: string; kind?: 'content' | 'history' | 'experiment'; animatedTitle?: boolean; onBack?: () => void }) {
  const { language, mode } = usePreferences()
  if (!animatedTitle && mode === 'static' && kind === 'content') {
    if (id in staticContent) return <StaticContentView id={id as StaticContentId} />
    if (id === 'experiments-active' || id === 'experiments-completed') return <StaticDescriptionsRedirect active={id === 'experiments-active'} />
  }
  const t = ui[language]
  const entry = content.find(item => item.id === id)
  const event = kind === 'history' ? historyEvents.find(item => item.id === id) : undefined
  const experiment = kind === 'experiment' ? experiments.find(item => item.id === id) : undefined
  if ((kind === 'content' && !entry) || (kind === 'history' && !event) || (kind === 'experiment' && !experiment)) return <article className="editorial-page"><h1>{t.pending}</h1><Link href={routes.mode('static', language)}>{t.backToTree}</Link></article>
  if (kind === 'content' && id === 'contact') return <ContactTransmission />

  const title = kind === 'content' ? entry!.copy[language].title : kind === 'history' ? (event!.copy[language].title ?? String(event!.year)) : experiment!.copy[language].title
  const backHref = kind === 'history' ? routes.content('history', language) : kind === 'experiment' ? routes.content(experiment!.status === 'active' ? 'experiments-active' : 'experiments-completed', language) : routes.mode('static', language)
  const backLabel = kind === 'content' ? t.backToTree : t.back

  return <article className="editorial-page" data-content-id={id}>
    {onBack ? <button type="button" className="editorial-back" onClick={onBack}><span aria-hidden="true">←</span> {backLabel}</button> : <Link className="editorial-back" href={backHref}><span aria-hidden="true">←</span> {backLabel}</Link>}
    <header className="editorial-header"><h1>{animatedTitle ? <TypedText text={title} /> : <BrandText text={title} />}</h1></header>
    {kind === 'content' && <>
      {id !== 'history' && <EditorialText entry={entry!} language={language} />}
      {id === 'mission' && animatedTitle && content.filter(item => item.id === 'communication' || item.id === 'connection').map(item => <section key={item.id} className="editorial-section"><h2 className="section-label">{item.copy[language].title}</h2><EditorialText entry={item} language={language} /></section>)}
      {id === 'actions' && actionSections.map(section => <section className="editorial-section" key={section.id} aria-labelledby={`action-${section.id}`}>
        <h2 className="section-label" id={`action-${section.id}`}>{section.heading[language]}</h2>
        <div className={`action-grid action-grid--${section.id}`}>{section.items.map((itemId, index) => {
          const item = content.find(candidate => candidate.id === itemId)!
          return <div className="action-card" key={itemId}><span className="action-number">{String(index + 1).padStart(2, '0')}</span><h3>{item.copy[language].title}</h3>{item.copy[language].lead && <p>{item.copy[language].lead}</p>}</div>
        })}</div>
      </section>)}
      {id === 'fields' && approachIds.map(itemId => {
        const item = content.find(candidate => candidate.id === itemId)!
        return <section className="editorial-section approach-section" key={itemId}><h2>{item.copy[language].title}</h2>{item.copy[language].lead && <p className="editorial-paragraph">{item.copy[language].lead}</p>}</section>
      })}
      {id === 'history' && <HistoryTimeline language={language} />}
      {id === 'experiments' && <ExperimentChronology language={language} />}
      {id === 'subjects' && <ExplorationSubjects language={language} />}
      {(id === 'experiments-active' || id === 'experiments-completed') && <ExperimentList status={id === 'experiments-active' ? 'active' : 'completed'} language={language} />}
      {id === 'contact' && <p className="editorial-placeholder">{t.contactPending}</p>}
      {['concept', 'art', 'emc', 'technology'].includes(id) && <p className="editorial-placeholder">{t.textPending}</p>}
    </>}
    {kind === 'history' && <HistoryDetails event={event!} language={language} />}
    {kind === 'experiment' && <ExperimentDetails experiment={experiment!} language={language} />}
  </article>
}

function ExperimentList({ status, language }: { status: 'active' | 'completed'; language: 'fr' | 'en' }) {
  const listed = experiments.filter(item => item.status === status)
  return <section className="editorial-section" aria-label={ui[language].experiments}>
    {listed.length ? <div className="editorial-links">{listed.map(item => <Link href={routes.experiment(item.id, language)} key={item.id}><strong>{item.copy[language].title}</strong></Link>)}</div> : <p className="editorial-placeholder">{ui[language].experimentsPending}</p>}
  </section>
}
