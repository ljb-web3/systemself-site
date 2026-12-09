import type { ContentId, Language } from '@/content/schema'
import { staticPaths, staticHref, type StaticContentId } from '@/content/static'

export type NavigationMode = 'static' | 'dynamic'
type Pair = Record<Language, string>

export const modePaths: Record<NavigationMode, Pair> = {
  static: { fr: '/statique', en: '/static' },
  dynamic: { fr: '/dynamique', en: '/dynamic' },
}

export const contentPaths: Record<ContentId, Pair> = {
  introduction: { fr: '/introduction', en: '/introduction' },
  history: { fr: '/histoire', en: '/history' },
  mission: { fr: '/mission', en: '/mission' },
  actions: { fr: '/actions', en: '/actions' },
  communication: { fr: '/communication', en: '/communication' },
  connection: { fr: '/connexion', en: '/connection' },
  fields: { fr: '/approches', en: '/approaches' },
  concept: { fr: '/concept', en: '/concept' },
  art: { fr: '/art', en: '/art' },
  emc: { fr: '/emc', en: '/asc' },
  technology: { fr: '/technologie', en: '/technology' },
  subjects: { fr: '/mission/matieres', en: '/mission/subjects' },
  experiments: { fr: '/experimentations', en: '/experiments' },
  'experiments-active': { fr: '/en-cours-a-venir', en: '/ongoing-upcoming' },
  'experiments-completed': { fr: '/terminees', en: '/completed' },
  contact: { fr: '/contact', en: '/contact' },
}

export type RouteMatch =
  | { kind: 'home'; language?: Language }
  | { kind: 'mode'; mode: NavigationMode; language?: Language }
  | { kind: 'content'; id: ContentId; language?: Language }
  | { kind: 'staticContent'; id: StaticContentId; language?: Language }
  | { kind: 'history'; id: string; language?: Language }
  | { kind: 'experiment'; id: string; language?: Language }
  | { kind: 'blog'; language?: Language }
  | { kind: 'blogArticle'; id: string; language?: Language }

const languageFor = (pair: Pair, pathname: string): Language | undefined => pair.fr === pair.en ? undefined : pair.fr === pathname ? 'fr' : 'en'

export function resolveRoute(pathname: string): RouteMatch | null {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/') return { kind: 'home' }
  if (path === '/experimentations/descriptions' || path === '/experiments/descriptions') return { kind: 'staticContent', id: 'descriptions', language: path.startsWith('/experimentations/') ? 'fr' : 'en' }
  for (const [id, pair] of Object.entries(staticPaths) as [StaticContentId, Pair][]) {
    if (pair.fr.split('/').length > 2 && (path === pair.fr || path === pair.en)) return { kind: 'staticContent', id, language: languageFor(pair, path) }
  }
  if (path === '/approche/actions') return { kind: 'staticContent', id: 'actions', language: 'fr' }
  if (path === '/champs' || path === '/fields') return { kind: 'content', id: 'fields', language: path === '/champs' ? 'fr' : 'en' }
  for (const [mode, pair] of Object.entries(modePaths) as [NavigationMode, Pair][]) {
    if (path === pair.fr || path === pair.en) return { kind: 'mode', mode, language: languageFor(pair, path) }
  }
  for (const [id, pair] of Object.entries(contentPaths) as [ContentId, Pair][]) {
    if (path === pair.fr || path === pair.en) return { kind: 'content', id, language: languageFor(pair, path) }
  }
  if (path === '/blog') return { kind: 'blog' }
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 2) {
    if (parts[0] === 'blog') return { kind: 'blogArticle', id: parts[1] }
    if (parts[0] === 'histoire' || parts[0] === 'history') return { kind: 'history', id: parts[1], language: parts[0] === 'histoire' ? 'fr' : 'en' }
    if (parts[0] === 'experimentations' || parts[0] === 'experiments') return { kind: 'experiment', id: parts[1], language: parts[0] === 'experimentations' ? 'fr' : 'en' }
  }
  return null
}

export const routes = {
  home: '/',
  mode: (_mode: NavigationMode, _language: Language) => '/',
  content: (id: ContentId, language: Language) => contentPaths[id][language],
  historyEvent: (id: string, language: Language) => `${contentPaths.history[language]}/${encodeURIComponent(id)}`,
  experiment: (id: string, language: Language) => `${contentPaths.experiments[language]}/${encodeURIComponent(id)}`,
  blog: '/blog',
  blogArticle: (id: string) => `/blog/${encodeURIComponent(id)}`,
}

export function translatePath(pathname: string, language: Language): string {
  const match = resolveRoute(pathname)
  if (!match) return pathname
  switch (match.kind) {
    case 'home': return routes.home
    case 'mode': return routes.mode(match.mode, language)
    case 'content': return routes.content(match.id, language)
    case 'staticContent': return staticHref(match.id, language)
    case 'history': return routes.historyEvent(match.id, language)
    case 'experiment': return routes.experiment(match.id, language)
    case 'blog': return routes.blog
    case 'blogArticle': return routes.blogArticle(match.id)
  }
}
