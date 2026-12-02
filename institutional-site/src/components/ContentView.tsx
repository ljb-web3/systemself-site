'use client'
import Link from 'next/link'
import { content, experiments, historyEvents } from '@/content'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import type { ContentId } from '@/content/schema'
export function ContentView({ id, kind = 'content' }: { id: string; kind?: 'content' | 'history' | 'experiment' }) {
  const { language, mode } = usePreferences()
  const entry = kind === 'history' ? historyEvents.find(x => x.id === id) : kind === 'experiment' ? experiments.find(x => x.id === id) : content.find(x => x.id === id)
  if (!entry) return <p>{ui[language].pending}</p>
  const copy = entry.copy[language]
  const listed = kind === 'content' && id === 'history' ? historyEvents.map(x => ({ id: x.id, label: `${x.year} — ${x.copy[language].title}`, href: routes.historyEvent(x.id) })) : kind === 'content' && id.startsWith('experiments-') ? experiments.filter(x => x.status === (id === 'experiments-active' ? 'active' : 'completed')).map(x => ({ id: x.id, label: x.copy[language].title, href: routes.experiment(x.id) })) : []
  return <article className="content-page"><Link className="eyebrow" href={mode === 'static' ? routes.static : routes.dynamic}>← {ui[language].back}</Link><h1>{copy.title}</h1>{'body' in copy && copy.body ? <p>{copy.body}</p> : id === 'contact' ? <p>{ui[language].contactPending}</p> : <p className="muted">{ui[language].pending}</p>}{listed.map(x => <Link className="list-link" href={x.href} key={x.id}>{x.label}</Link>)}{id === 'mission' && <Link className="list-link" href={routes.content('subjects')}>{content.find(x => x.id === 'subjects')!.copy[language].title}</Link>}</article>
}
