'use client'
import Link from 'next/link'
import { content, historyEvents, experiments } from '@/content'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import type { ContentId } from '@/content/schema'
const groups: ContentId[][] = [['history'], ['mission','communication','connection'], ['fields','art','emc','technology'], ['experiments','experiments-active','experiments-completed']]
export function ModeView({ mode }: { mode: 'static' | 'dynamic' }) {
  const { language } = usePreferences()
  return <section className="mode-view"><p className="eyebrow">{mode === 'static' ? ui[language].static : ui[language].dynamic} / SYSTEM SELF</p>{mode === 'static' ? <div className="directory">{groups.map((group) => <div className="directory-group" key={group[0]}>{group.map((id, index) => { const entry = content.find(item => item.id === id)!; return <Link key={id} href={routes.content(id)} style={{ paddingInlineStart: index ? '2rem' : 0 }}>{index ? '└─ ' : '▣ '}{entry.copy[language].title}</Link> })}</div>)}</div> : <div className="dynamic-map"><p>{ui[language].pending}</p><div className="map-links">{(['mission','communication','connection','art','emc','technology','subjects','history','experiments-active','experiments-completed'] as ContentId[]).map(id => { const entry = content.find(item => item.id === id)!; return <Link key={id} href={routes.content(id)}>{entry.copy[language].title}</Link> })}</div><div className="history-links">{historyEvents.map(event => <Link key={event.id} href={routes.historyEvent(event.id)}>{event.year} — {event.copy[language].title}</Link>)}</div>{experiments.map(experiment => <Link key={experiment.id} href={routes.experiment(experiment.id)}>{experiment.copy[language].title}</Link>)}</div>}</section>
}
