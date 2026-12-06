'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { articleContent, articleDate, articleTitle, publishedArticles, type BlogArticle } from '@/content/blog'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { MediaFigure } from './MediaFigure'
import { TreeReturnLink } from './TreeReturnLink'
import { TreeRoots, TreeTrunk, TreeBranches, TreeLeaves } from './tree/CyberneticTree'
import { TreeSoil } from './tree/TreeSoil'
import { InformationFlow } from './tree/InformationFlow'
import { useTreeReconstruction } from './tree/useTreeReconstruction'
import './blog.css'

const layout = { treeWidth: 780, leafWidth: 220, leafHeight: 270, leafStep: 330, floatX: 7, floatY: 9, floatSeconds: 11, perspective: 700, rotateX: 12, rotateY: 30, rotateZ: 5 } as const
const scrollKey = 'system-self-blog-scroll'

function rememberBlogPosition() { sessionStorage.setItem(scrollKey, String(window.scrollY)) }

export function BlogTree() {
  const { language } = usePreferences()
  const reconstruction = useTreeReconstruction(false, { autoIntervalMs: 2000, autoOnce: true, initialDelayMs: 0, fallLeavesAfterFlip: true })
  return <div ref={reconstruction.root} className="blog-tree" aria-hidden="true"><svg viewBox="0 0 1200 1640" focusable="false">
    <TreeRoots language={language} onSelect={() => {}} />
    <TreeTrunk missionAvailable={false} onMissionSelect={() => {}} />
    <TreeBranches language={language} onSelect={() => {}} />
    <TreeLeaves />
    <TreeSoil language={language} phase="idle" available={false} onSelect={() => {}} onClose={() => {}} />
    <InformationFlow paused={false} />
  </svg></div>
}

export function FloatingArticleLeaf({ article, index }: { article: BlogArticle; index: number }) {
  const { language } = usePreferences()
  const router = useRouter()
  const [activating, setActivating] = useState(false)
  const [inView, setInView] = useState(false)
  const leaf = useRef<HTMLAnchorElement | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  useEffect(() => {
    const node = leaf.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '-40% 0px -40% 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const title = articleTitle(article, language)
  const date = articleDate(article, language)
  const activate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || activating) return
    rememberBlogPosition()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off') return
    event.preventDefault()
    setActivating(true)
    timer.current = setTimeout(() => router.push(routes.blogArticle(article.slug)), 420)
  }
  const style = { '--leaf-index': index, '--leaf-duration': `${layout.floatSeconds + index % 4 * 1.7}s`, '--leaf-rotation-duration': `${layout.floatSeconds * 1.35 + index % 5 * 1.9}s`, '--leaf-delay': `${-(index % 5) * 2.3}s`, '--leaf-rotation-delay': `${-(index % 4) * 3.1}s`, '--leaf-x': `${layout.floatX + index % 3 * 2}px`, '--leaf-y': `${layout.floatY + index % 4 * 2}px`, '--leaf-perspective': `${layout.perspective}px`, '--leaf-rotate-x': `${layout.rotateX}deg`, '--leaf-rotate-y': `${layout.rotateY}deg`, '--leaf-rotate-z': `${layout.rotateZ}deg` } as CSSProperties
  return <li className="blog-leaf-item" style={style}>
    <Link ref={leaf} className={`blog-article-leaf${activating ? ' blog-article-leaf--activating' : ''}${inView ? ' blog-article-leaf--in-view' : ''}`} href={routes.blogArticle(article.slug)} aria-label={`${title}, ${date}`} onClick={activate}>
      <span className="blog-leaf-surface"><span className="blog-leaf-shape" aria-hidden="true"><svg viewBox="-8 -10 16 20" preserveAspectRatio="none"><path d="M-8 0 L0 -10 L8 0 L0 10 Z" /></svg></span><time dateTime={article.publicationDate} className="blog-leaf-date">{date}</time></span>
      <span className="blog-leaf-title">{title}</span>
    </Link>
  </li>
}

export function ArticleList({ articles }: { articles: BlogArticle[] }) {
  const { language } = usePreferences()
  return <ol className="blog-article-list">{articles.map(article => <li key={article.id}>
    <Link href={routes.blogArticle(article.slug)} onClick={rememberBlogPosition}>
      <span>{articleTitle(article, language)}</span><time dateTime={article.publicationDate}>{articleDate(article, language)}</time>
    </Link>
  </li>)}</ol>
}

export function StaticBlog({ articles }: { articles: BlogArticle[] }) {
  const { language } = usePreferences()
  return <article className="editorial-page static-blog">
    <header className="editorial-header"><h1>BLOG</h1></header>
    {articles.length ? <ArticleList articles={articles} /> : <p className="editorial-placeholder">{ui[language].blogPending}</p>}
  </article>
}

export function DynamicBlog({ articles }: { articles: BlogArticle[] }) {
  const { language } = usePreferences()
  return <article className="editorial-page dynamic-blog" style={{ '--blog-tree-width': `${layout.treeWidth}px`, '--blog-leaf-width': `${layout.leafWidth}px`, '--blog-leaf-height': `${layout.leafHeight}px`, '--blog-leaf-step': `${layout.leafStep}px` } as CSSProperties}>
    <header className="editorial-header dynamic-blog-return-header"><TreeReturnLink /><h1>BLOG</h1></header>
    <div className="dynamic-blog-composition">
      <div className="dynamic-blog-articles">{articles.length ? <ol aria-label={ui[language].articles}>{articles.map((article, index) => <FloatingArticleLeaf key={article.id} article={article} index={index} />)}</ol> : <p className="editorial-placeholder">{ui[language].blogPending}</p>}</div>
      <BlogTree />
    </div>
  </article>
}

export function ArticleContent({ article }: { article: BlogArticle }) {
  const { language } = usePreferences()
  return <div className="blog-article-content">
    {article.summary && <p className="editorial-lead">{article.summary[language]}</p>}
    {articleContent(article, language).map((block, index) => block.kind === 'heading' ? block.level === 2 ? <h2 key={index}>{block.text}</h2> : <h3 key={index}>{block.text}</h3> : block.kind === 'quote' ? <blockquote key={index}><p>{block.text}</p>{block.attribution && <footer>{block.attribution}</footer>}</blockquote> : <p key={index}>{block.text}</p>)}
    {article.media?.length ? <section className="blog-article-media" aria-label={ui[language].media}>{article.media.map(media => <MediaFigure key={media.id} media={media} language={language} />)}</section> : null}
    {article.references?.length ? <section className="blog-article-references"><h2>{language === 'fr' ? 'RÉFÉRENCES ET SOURCES' : 'REFERENCES AND SOURCES'}</h2><ol>{article.references.map(reference => <li key={reference.id}>{reference.href ? <a href={reference.href}>{reference.text[language]}</a> : reference.text[language]}</li>)}</ol></section> : null}
    {article.links?.length ? <nav className="blog-article-links" aria-label={language === 'fr' ? 'Liens associés' : 'Related links'}>{article.links.map(link => <a key={link.id} href={link.href}>{link.label[language]}</a>)}</nav> : null}
  </div>
}

export function ArticlePage({ article }: { article: BlogArticle }) {
  const { language } = usePreferences()
  return <article className="editorial-page blog-article-page">
    <Link className="editorial-back" href={routes.blog}>← {language === 'fr' ? 'RETOUR AU BLOG' : 'BACK TO BLOG'}</Link>
    <header className="editorial-header"><h1>{articleTitle(article, language)}</h1>
      <div className="blog-article-byline"><time dateTime={article.publicationDate}>{articleDate(article, language)}</time>{article.author && <span>{article.author}</span>}</div>
    </header>
    <ArticleContent article={article} />
  </article>
}

export function BlogView({ id }: { id?: string }) {
  const { language, mode } = usePreferences()
  const articles = publishedArticles()
  const article = id ? articles.find(item => item.slug === id) : undefined
  useEffect(() => {
    if (id) return
    const saved = sessionStorage.getItem(scrollKey)
    if (!saved) return
    sessionStorage.removeItem(scrollKey)
    const position = Number(saved)
    if (Number.isFinite(position)) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, position)))
  }, [id])
  if (id) return article ? <ArticlePage article={article} /> : <article className="editorial-page"><h1>{ui[language].articlePending}</h1><Link href={routes.blog}>{language === 'fr' ? 'RETOUR AU BLOG' : 'BACK TO BLOG'}</Link></article>
  return mode === 'static' ? <StaticBlog articles={articles} /> : <DynamicBlog articles={articles} />
}
