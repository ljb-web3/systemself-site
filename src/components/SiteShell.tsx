'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { content, experiments, historyEvents } from '@/content'
import { articleTitle, publishedArticles } from '@/content/blog'
import { usePreferences } from '@/lib/preferences'
import { resolveRoute, routes, translatePath } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { ThemeSwitcher } from './ThemeSwitcher'
import { TreeReturnLink } from './TreeReturnLink'
import { staticContent } from '@/content/static'

function LanguageSwitcher() {
  const { language, setLanguage } = usePreferences()
  const pathname = usePathname()
  const router = useRouter()
  const changeLanguage = (target: 'fr' | 'en') => { setLanguage(target); const path = translatePath(pathname, target); if (path !== pathname) router.push(path) }
  return <div className="text-switcher" role="group" aria-label={language === 'fr' ? 'Langue' : 'Language'}>
    <button type="button" lang="fr" aria-pressed={language === 'fr'} onClick={() => changeLanguage('fr')}>FR</button>
    <span aria-hidden="true">/</span>
    <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>EN</button>
  </div>
}

function ModeSwitcher({ pathname }: { pathname: string }) {
  const { language, mode, setMode, navigationOpen } = usePreferences()
  const match = resolveRoute(pathname)
  const onContact = match?.kind === 'content' && match.id === 'contact'
  const onBlog = match?.kind === 'blog'
  const stayOnPage = onContact || onBlog
  const active = match?.kind === 'mode' ? match.mode : stayOnPage || (pathname === '/' && navigationOpen) ? mode : null
  return <nav className="mode-switcher" aria-label={language === 'fr' ? 'Mode de navigation' : 'Navigation mode'}>
    {stayOnPage ? <button type="button" aria-pressed={active === 'static'} onClick={() => setMode('static')}>{ui[language].static}</button> : <Link href={routes.mode('static', language)} aria-current={active === 'static' ? 'page' : undefined} onClick={() => setMode('static')}>{ui[language].static}</Link>}
    <span aria-hidden="true">/</span>
    {stayOnPage ? <button type="button" aria-pressed={active === 'dynamic'} onClick={() => setMode('dynamic')}>{ui[language].dynamic}</button> : <Link href={routes.mode('dynamic', language)} aria-current={active === 'dynamic' ? 'page' : undefined} onClick={() => setMode('dynamic')}>{ui[language].dynamic}</Link>}
  </nav>
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { language, mode, navigationOpen, setNavigationOpen } = usePreferences()
  const isHome = pathname === routes.home && !navigationOpen
  const currentRoute = resolveRoute(pathname)
  const isStaticDirectory = (pathname === routes.home && navigationOpen && mode === 'static') || (currentRoute?.kind === 'mode' && currentRoute.mode === 'static')
  const dynamicContact = mode === 'dynamic' && pathname === routes.content('contact', language)
  const brand = <Link className="wordmark" href={routes.home} onClick={() => setNavigationOpen(false)} aria-label={language === 'fr' ? 'SYSTEM SELF — accueil' : 'SYSTEM SELF — home'}>SYSTEM SELF</Link>
  useEffect(() => {
    const route = resolveRoute(pathname)
    const name = route?.kind === 'home' && navigationOpen ? ui[language][mode] : route?.kind === 'mode' ? (route.mode === 'static' ? ui[language].static : ui[language].dynamic)
      : route?.kind === 'staticContent' ? staticContent[route.id][language].title
      : route?.kind === 'content' ? (mode === 'static' && route.id in staticContent ? staticContent[route.id as keyof typeof staticContent][language].title : content.find(item => item.id === route.id)?.copy[language].title)
      : route?.kind === 'history' ? historyEvents.find(item => item.id === route.id)?.copy[language].title
      : route?.kind === 'experiment' ? experiments.find(item => item.id === route.id)?.copy[language].title
      : route?.kind === 'blogArticle' ? (() => { const article = publishedArticles().find(item => item.slug === route.id); return article && articleTitle(article, language) })()
      : route?.kind === 'blog' ? 'Blog' : undefined
    document.title = name ? `${name} | SYSTEM SELF` : 'SYSTEM SELF | ' + (language === 'fr' ? 'Accueil' : 'Home')
  }, [pathname, language, mode, navigationOpen])
  return <div className={`site-shell${isHome ? ' site-shell--home' : ''}${isStaticDirectory ? ' site-shell--static-directory' : ''}`}>
    <a className="skip-link" href="#main-content">{language === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}</a>
    <header className="site-header">
      {dynamicContact ? <div className="contact-return-origin">{brand}<TreeReturnLink className="contact-tree-return" /></div> : brand}
      <div className="header-controls">
        {!isHome && <ModeSwitcher pathname={pathname} />}
        <div className="preference-controls"><LanguageSwitcher /><ThemeSwitcher /></div>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="site-footer">{isHome && <a className="footer-instagram" href="https://www.instagram.com/systemself_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram — @systemself_"><svg width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="1" y="1" width="26" height="20" rx="3" /><circle cx="14" cy="11" r="5" /><circle cx="22" cy="6" r="1" fill="currentColor" stroke="none" /></svg></a>}<a className="footer-legal" href={language === 'fr' ? '/statuts-system-self.pdf' : '/articles-of-association-system-self.pdf'} target="_blank" rel="noopener noreferrer"><span className="footer-legal-desktop">{language === 'fr' ? 'Association loi 1901' : 'Association under the 1901 french law'}</span><span className="footer-legal-mobile">{language === 'fr' ? 'Association loi 1901' : 'Association under the 1901 law'}</span></a><nav className="footer-links" aria-label={language === 'fr' ? 'Liens complémentaires' : 'Additional links'}><Link href={routes.blog}>BLOG</Link><Link href={routes.content('contact', language)}>CONTACT</Link></nav></footer>
  </div>
}
