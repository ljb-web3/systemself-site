'use client'
import Link from 'next/link'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import type { ReactNode } from 'react'
export function SiteShell({ children }: { children: ReactNode }) {
  const { language, setLanguage, theme, setTheme, mode, setMode } = usePreferences()
  const t = ui[language]
  return <div className="site-shell"><header className="site-header"><Link className="wordmark" href={routes.home}>SYSTEM SELF</Link><nav aria-label="Preferences" className="controls"><button onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')} aria-label="Change language">{language.toUpperCase()}</button><button onClick={() => setTheme(theme === 'white' ? 'black' : 'white')} aria-label="Change theme">{theme === 'white' ? t.white : t.black}</button><Link href={mode === 'static' ? routes.dynamic : routes.static} onClick={() => setMode(mode === 'static' ? 'dynamic' : 'static')}>{mode === 'static' ? t.dynamic : t.static}</Link></nav></header><main>{children}</main><footer><Link href={routes.content('contact')}>CONTACT</Link></footer></div>
}
