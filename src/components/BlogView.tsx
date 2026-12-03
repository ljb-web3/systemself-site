'use client'

import Link from 'next/link'
import { blogArticles } from '@/content/blog'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'

export function BlogView({ id }: { id?: string }) {
  const { language } = usePreferences()
  const article = id ? blogArticles.find(item => item.id === id) : undefined
  const t = ui[language]
  return <article className="editorial-page blog-page">
    <Link className="editorial-back" href={id ? routes.blog : routes.mode('static', language)}><span aria-hidden="true">←</span> {t.back}</Link>
    <header className="editorial-header"><h1>{article?.copy[language].title ?? 'BLOG'}</h1></header>
    {id ? article ? <>
      {article.publishedAt && <p className="eyebrow">{article.publishedAt}</p>}
      {article.copy[language].summary && <p className="editorial-lead">{article.copy[language].summary}</p>}
      {article.copy[language].paragraphs.map((paragraph, index) => <p className="editorial-paragraph" key={index}>{paragraph}</p>)}
    </> : <p className="editorial-placeholder">{t.articlePending}</p> :
      blogArticles.length ? <nav className="editorial-links" aria-label={t.articles}>{blogArticles.map(item => <Link href={routes.blogArticle(item.id)} key={item.id}><strong>{item.copy[language].title}</strong></Link>)}</nav>
        : <p className="editorial-placeholder">{t.blogPending}</p>}
  </article>
}
