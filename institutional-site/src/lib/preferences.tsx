'use client'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Language } from '@/content/schema'
import type { NavigationMode } from './routes'
export type Theme = 'white' | 'black'
type Preferences = { language: Language; theme: Theme; mode: NavigationMode; setLanguage: (v: Language) => void; setTheme: (v: Theme) => void; setMode: (v: NavigationMode) => void }
const Context = createContext<Preferences | null>(null)
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr')
  const [theme, setTheme] = useState<Theme>('white')
  const [mode, setMode] = useState<NavigationMode>('static')
  const [ready, setReady] = useState(false)
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem('system-self-site-preferences') || '{}'); if (saved.language === 'fr' || saved.language === 'en') setLanguage(saved.language); if (saved.theme === 'white' || saved.theme === 'black') setTheme(saved.theme); if (saved.mode === 'static' || saved.mode === 'dynamic') setMode(saved.mode) } catch {} setReady(true) }, [])
  useEffect(() => { if (ready) localStorage.setItem('system-self-site-preferences', JSON.stringify({ language, theme, mode })); document.documentElement.lang = language; document.documentElement.dataset.theme = theme }, [language, theme, mode, ready])
  return <Context.Provider value={{ language, theme, mode, setLanguage, setTheme, setMode }}>{children}</Context.Provider>
}
export function usePreferences() { const value = useContext(Context); if (!value) throw new Error('PreferencesProvider missing'); return value }
