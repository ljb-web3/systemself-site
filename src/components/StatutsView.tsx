'use client'

import Link from 'next/link'
import statuts from '@/content/statuts.json'
import { usePreferences } from '@/lib/preferences'

export function StatutsView() {
  const { language } = usePreferences()
  const copy = statuts[language]
  return <article className="editorial-page statuts-page" lang={language}>
    <Link className="editorial-back" href="/">← {language === 'fr' ? 'Retour à l’accueil' : 'Back to home'}</Link>
    <header className="editorial-header"><h1>{copy.title}</h1></header>
    {copy.introduction.map((text, index) => <p className="editorial-paragraph" key={index}>{text}</p>)}
    {copy.articles.map((article, index) => <section className="editorial-section" id={`article-${index + 1}`} key={article.title}>
      <h2>{article.title}</h2>
      {article.blocks.map((block, blockIndex) => 'items' in block
        ? <ul className="editorial-paragraph" key={blockIndex}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>
        : block.type === 'heading' ? <h3 key={blockIndex}>{block.text}</h3>
        : <p className="editorial-paragraph" key={blockIndex}>{block.text}</p>)}
    </section>)}
  </article>
}
