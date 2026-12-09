import { notFound, permanentRedirect } from 'next/navigation'
import { BlogView } from '@/components/BlogView'
import { ContentView } from '@/components/ContentView'
import { ModeView } from '@/components/ModeView'
import { StaticContentView } from '@/components/StaticContentView'
import { staticContent } from '@/content/static'
import { resolveRoute } from '@/lib/routes'
import { content, experiments, historyEvents } from '@/content'
import { articleTitle, publishedArticles } from '@/content/blog'

export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params
  const route = resolveRoute(`/${segments.join('/')}`)
  const language = route?.language ?? 'fr'
  const title = route?.kind === 'mode' ? (route.mode === 'static' ? (language === 'fr' ? 'Arborescence statique' : 'Static directory') : (language === 'fr' ? 'Arbre cybernétique' : 'Cybernetic tree'))
    : route?.kind === 'staticContent' ? staticContent[route.id][language].title
    : route?.kind === 'content' ? (route.id in staticContent ? staticContent[route.id as keyof typeof staticContent][language].title : content.find(item => item.id === route.id)?.copy[language].title)
    : route?.kind === 'history' ? historyEvents.find(item => item.id === route.id)?.copy[language].title
    : route?.kind === 'experiment' ? experiments.find(item => item.id === route.id)?.copy[language].title
    : route?.kind === 'blogArticle' ? (() => { const article = publishedArticles().find(item => item.slug === route.id); return article && articleTitle(article, language) })()
    : route?.kind === 'blog' ? 'Blog' : undefined
  return { title: title ? `${title} | SYSTEM SELF` : 'SYSTEM SELF' }
}

export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params
  if (segments.join('/') === 'experimentations/descriptions') permanentRedirect('/experimentations/terminees')
  const route = resolveRoute(`/${segments.join('/')}`)
  if (!route) notFound()
  switch (route.kind) {
    case 'mode': return <ModeView mode={route.mode} />
    case 'content': return <ContentView id={route.id} />
    case 'staticContent': return <StaticContentView id={route.id} />
    case 'history': return <ContentView id={route.id} kind="history" />
    case 'experiment': return <ContentView id={route.id} kind="experiment" />
    case 'blog': return <BlogView />
    case 'blogArticle': return <BlogView id={route.id} />
    default: notFound()
  }
}
