import { notFound } from 'next/navigation'
import { BlogView } from '@/components/BlogView'
import { ContentView } from '@/components/ContentView'
import { ModeView } from '@/components/ModeView'
import { resolveRoute } from '@/lib/routes'

export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params
  const route = resolveRoute(`/${segments.join('/')}`)
  if (!route) notFound()
  switch (route.kind) {
    case 'mode': return <ModeView mode={route.mode} />
    case 'content': return <ContentView id={route.id} />
    case 'history': return <ContentView id={route.id} kind="history" />
    case 'experiment': return <ContentView id={route.id} kind="experiment" />
    case 'blog': return <BlogView />
    case 'blogArticle': return <BlogView id={route.id} />
    default: notFound()
  }
}
