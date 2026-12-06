'use client'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import type { Language } from '@/content/schema'
import { resolveRoute, type NavigationMode } from './routes'
export type Theme = 'white' | 'black'
type Preferences = { language: Language; theme: Theme; mode: NavigationMode; navigationOpen: boolean; setNavigationOpen: (v: boolean) => void; setLanguage: (v: Language) => void; setTheme: (v: Theme) => void; setMode: (v: NavigationMode) => void }
const Context = createContext<Preferences | null>(null)
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [language, setLanguage] = useState<Language>('fr')
  const [theme, setTheme] = useState<Theme>('white')
  const [mode, updateMode] = useState<NavigationMode>('static')
  const [navigationOpen, updateNavigationOpen] = useState(false)
  const setNavigationOpen = useCallback((value: boolean) => {
    updateNavigationOpen(value)
    try { sessionStorage.setItem('system-self-navigation-open', String(value)) } catch {}
  }, [])
  const setMode = useCallback((value: NavigationMode) => {
    updateMode(value)
    setNavigationOpen(true)
    try { const saved = JSON.parse(localStorage.getItem('system-self-site-preferences') || '{}'); localStorage.setItem('system-self-site-preferences', JSON.stringify({ ...saved, mode: value })) } catch {}
  }, [setNavigationOpen])
  const [ready, setReady] = useState(false)
  const chooseLanguage = (value: Language) => {
    setLanguage(value)
    try { const saved = JSON.parse(localStorage.getItem('system-self-site-preferences') || '{}'); localStorage.setItem('system-self-site-preferences', JSON.stringify({ ...saved, language: value })) } catch {}
    document.documentElement.lang = value
  }
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem('system-self-site-preferences') || '{}'); if (saved.language === 'fr' || saved.language === 'en') setLanguage(saved.language); if (saved.theme === 'white' || saved.theme === 'black') setTheme(saved.theme); if (saved.mode === 'static' || saved.mode === 'dynamic') updateMode(saved.mode) } catch {} setReady(true) }, [])
  useEffect(() => { const route = resolveRoute(pathname); if (route?.language) setLanguage(route.language); if (pathname !== '/') setNavigationOpen(true); if (route?.kind === 'mode') setMode(route.mode); if (route?.kind === 'staticContent') setMode('static') }, [pathname, setMode, setNavigationOpen])
  useEffect(() => { if (ready) localStorage.setItem('system-self-site-preferences', JSON.stringify({ language, theme, mode })); document.documentElement.lang = language; document.documentElement.dataset.theme = theme }, [language, theme, mode, ready])
  useEffect(() => { try { updateNavigationOpen(sessionStorage.getItem('system-self-navigation-open') === 'true') } catch {} }, [])
  return <Context.Provider value={{ language, theme, mode, navigationOpen, setNavigationOpen, setLanguage: chooseLanguage, setTheme, setMode }}>{children}</Context.Provider>
}
export function usePreferences() { const value = useContext(Context); if (!value) throw new Error('PreferencesProvider missing'); return value }
