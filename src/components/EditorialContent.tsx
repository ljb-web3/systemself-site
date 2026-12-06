import { BrandText } from './BrandText'
import { HistoricalAnimation } from './HistoricalAnimation'
import { MediaFigure } from './MediaFigure'
import Link from 'next/link'
import { content, experimentChronology, explorationSubjects, historyEvents } from '@/content'
import type { ContentEntry, Experiment, HistoryEvent, Language } from '@/content/schema'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'

export function EditorialText({ entry, language }: { entry: ContentEntry; language: Language }) {
  const copy = entry.copy[language]
  return <>
    {copy.lead && <p className="editorial-lead">{copy.lead}</p>}
    {copy.paragraphs?.map((paragraph, index) => <p className="editorial-paragraph" key={index}>{paragraph}</p>)}
  </>
}

export function HistoryTimeline({ language }: { language: Language }) {
  return <ol className="history-timeline history-timeline--events">{historyEvents.map(event => <li key={event.id} data-event-id={event.id}>
    <Link className="history-event-link" href={routes.historyEvent(event.id, language)} aria-label={`${event.year}: ${event.copy[language].title}`}>
      <span className="history-year">{event.year}</span>
      <span className="history-event-title"><BrandText text={event.copy[language].title} /></span>
    </Link>
  </li>)}</ol>
}

export function HistoryDetails({ event, language }: { event: HistoryEvent; language: Language }) {
  return <div className="history-event-details">
    <p className="editorial-lead">{event.year}</p>
    <HistoricalAnimation eventId={event.id} language={language} />
    <div data-history-narrative={event.id}>
      {event.copy[language].paragraphs.map((paragraph, index) => <p className="editorial-paragraph" key={index}><BrandText text={paragraph} /></p>)}
      {!event.copy[language].paragraphs.length && <p className="editorial-placeholder">{ui[language].textPending}</p>}
    </div>
    <section className="media-grid" data-history-media={event.id} aria-label={ui[language].media}>
      {event.media.map(media => <MediaFigure key={media.id} media={media} language={language} />)}
    </section>
  </div>
}

export function ExperimentChronology({ language }: { language: Language }) {
  return <section className="editorial-section" aria-labelledby="experiment-chronology-title">
    <h2 className="section-label" id="experiment-chronology-title">{ui[language].timeline}</h2>
    <ol className="history-timeline">{experimentChronology.map(entry => <li key={entry.id} data-experiment-date-id={entry.id}>
      <span className="history-year">{entry.date ?? '—'}</span>
      <div className="history-detail"><h3>{entry.copy[language].title}</h3>
        {entry.copy[language].paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {!entry.date && <p className="editorial-placeholder">{ui[language].datePending}</p>}
      </div>
    </li>)}</ol>
  </section>
}

export function ExplorationSubjects({ language }: { language: Language }) {
  return <section className="editorial-section" aria-labelledby="subjects-title">
    <h2 className="section-label" id="subjects-title">{content.find(item => item.id === 'subjects')!.copy[language].title}</h2>
    <ul className="subject-grid">{explorationSubjects.map((subject, index) => <li key={subject.id}><span>{String(index + 1).padStart(2, '0')}</span>{subject.label[language]}{subject.paragraphs?.[language]?.map((paragraph, paragraphIndex) => <p className="editorial-paragraph" key={paragraphIndex}>{paragraph}</p>)}</li>)}</ul>
  </section>
}

export function ExplorationMattersContent({ language }: { language: Language }) {
  return <div className="exploration-matters-content">{explorationSubjects.map(subject => <section key={subject.id} className="exploration-matter" data-subject-id={subject.id}>
    <h2>{subject.label[language].toUpperCase()}</h2>
    {subject.paragraphs?.[language]?.length ? subject.paragraphs[language].map((paragraph, index) => <p className="editorial-paragraph" key={index}>{paragraph}</p>) : <p className="editorial-paragraph editorial-placeholder">{ui[language].textPending}</p>}
  </section>)}</div>
}

export function EditorialLinks({ ids, language }: { ids: ContentEntry['id'][]; language: Language }) {
  return <nav className="editorial-section editorial-links" aria-label={ui[language].related}>
    {ids.map((id) => { const entry = content.find(item => item.id === id)!; return <Link key={id} href={routes.content(id, language)}><strong>{entry.copy[language].title}</strong></Link> })}
  </nav>
}

export function ExperimentDetails({ experiment, language }: { experiment: Experiment; language: Language }) {
  const copy = experiment.copy[language]
  const sections = [
    [ui[language].presentation, copy.presentation],
    [ui[language].protocol, copy.protocol],
    [ui[language].results, copy.results],
  ] as const
  return <>
    <div className="experiment-meta"><span>{ui[language].status}: {experiment.status === 'active' ? ui[language].active : ui[language].completed}</span>{copy.period && <span>{ui[language].period}: {copy.period}</span>}</div>
    {copy.summary && <p className="editorial-lead">{copy.summary}</p>}
    {experiment.fields.length > 0 && <section className="editorial-section"><h2 className="section-label">{ui[language].associatedFields}</h2><ul className="field-list">{experiment.fields.map(id => <li key={id}>{content.find(item => item.id === id)!.copy[language].title}</li>)}</ul></section>}
    {sections.map(([heading, paragraphs]) => paragraphs?.length ? <section className="editorial-section" key={heading}><h2 className="section-label">{heading}</h2>{paragraphs.map((paragraph, index) => <p className="editorial-paragraph" key={index}>{paragraph}</p>)}</section> : null)}
    {experiment.media?.length ? <section className="editorial-section media-grid" aria-label={ui[language].media}>{experiment.media.map(media => <MediaFigure key={media.id} media={media} language={language} />)}</section> : null}
    {experiment.links?.length ? <section className="editorial-section editorial-links" aria-label={ui[language].externalLinks}>{experiment.links.map(link => <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer"><strong>{link.label[language]}</strong><span aria-hidden="true">↗</span></a>)}</section> : null}
  </>
}
