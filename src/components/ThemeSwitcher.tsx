'use client'
import { usePreferences } from '@/lib/preferences'
import { ui } from '@/i18n/ui'
export function ThemeSwitcher() {
  const { language, theme, setTheme } = usePreferences()
  const t = ui[language]
  return <div className="theme-switcher" role="group" aria-label={language === 'fr' ? 'Thème' : 'Theme'}><button type="button" aria-pressed={theme === 'white'} onClick={() => setTheme('white')}>{t.white}</button><span aria-hidden="true">/</span><button type="button" aria-pressed={theme === 'black'} onClick={() => setTheme('black')}>{t.black}</button></div>
}
