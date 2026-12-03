'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { usePreferences } from '@/lib/preferences'
import { resolveRoute, routes, translatePath } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { ThemeSwitcher } from './ThemeSwitcher'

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
  const { language, mode, setMode } = usePreferences()
  const match = resolveRoute(pathname)
  const active = match?.kind === 'mode' ? match.mode : mode
  return <nav className="mode-switcher" aria-label={language === 'fr' ? 'Mode de navigation' : 'Navigation mode'}>
    <Link href={routes.mode('static', language)} aria-current={active === 'static' ? 'page' : undefined} onClick={() => setMode('static')}>{ui[language].static}</Link>
    <span aria-hidden="true">/</span>
    <Link href={routes.mode('dynamic', language)} aria-current={active === 'dynamic' ? 'page' : undefined} onClick={() => setMode('dynamic')}>{ui[language].dynamic}</Link>
  </nav>
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { language } = usePreferences()
  const isHome = pathname === routes.home
  return <div className={`site-shell${isHome ? ' site-shell--home' : ''}`}>
    <header className="site-header">
      <Link className="wordmark" href={routes.home} aria-label={language === 'fr' ? 'SYSTEM SELF — accueil' : 'SYSTEM SELF — home'}>SYSTEM SELF</Link>
      <div className="header-controls">
        {!isHome && <ModeSwitcher pathname={pathname} />}
        <div className="preference-controls"><LanguageSwitcher /><ThemeSwitcher /></div>
      </div>
    </header>
    <main id="main-content">{children}</main>
    <footer className="site-footer"><span className="footer-legal"><span className="footer-legal-desktop">{language === 'fr' ? 'Association loi 1920' : 'Association under the 1920 law'}</span><span className="footer-legal-mobile">{language === 'fr' ? 'Association loi 1901' : 'Association under the 1901 law'}</span></span><nav className="footer-links" aria-label={language === 'fr' ? 'Liens complémentaires' : 'Additional links'}><Link href={routes.blog}>BLOG</Link><Link href={routes.content('contact', language)}>CONTACT</Link></nav></footer>
  </div>
}
