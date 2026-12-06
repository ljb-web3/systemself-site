'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { content } from '@/content'
import type { ContentId } from '@/content/schema'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { CyberneticTree } from './tree/CyberneticTree'

const groups: { root: ContentId; children: ContentId[] }[] = [
  { root: 'introduction', children: ['history'] },
  { root: 'mission', children: ['actions'] },
  { root: 'fields', children: ['concept'] },
  { root: 'experiments', children: ['experiments-active', 'experiments-completed'] },
]

export function ModeView({ mode }: { mode: 'static' | 'dynamic' }) {
  const { language } = usePreferences()
  const pathname = usePathname()
  const [open, setOpen] = useState<Record<string, boolean>>({ introduction: true, mission: true, fields: true, experiments: true })

  useEffect(() => {
    if (mode !== 'static') return
    const saved = sessionStorage.getItem('system-self-static-return-scroll')
    if (!saved) return
    sessionStorage.removeItem('system-self-static-return-scroll')
    const position = Number(saved)
    if (Number.isFinite(position)) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, position)))
  }, [mode])

  const rememberPosition = () => sessionStorage.setItem('system-self-static-return-scroll', String(window.scrollY))

  return <section className={`mode-view mode-view--${mode}`} aria-labelledby="mode-title">
    <h1 id="mode-title" className="sr-only">{mode === 'static' ? (language === 'fr' ? 'Arborescence statique' : 'Static directory') : (language === 'fr' ? 'Arbre dynamique' : 'Dynamic tree')}</h1>
    {mode === 'static' ? <nav className="directory" aria-label={language === 'fr' ? 'Arborescence' : 'Directory'}><ul className="directory-list">
      {groups.map(({ root, children }) => {
        const entry = content.find(item => item.id === root)!
        const expanded = open[root] ?? true
        return <li className="directory-group" key={root}>
          <div className="directory-root">
            {children.length ? <button className="directory-toggle" type="button" aria-expanded={expanded} aria-controls={`directory-${root}`} aria-label={`${language === 'fr' ? (expanded ? 'Fermer' : 'Ouvrir') : (expanded ? 'Close' : 'Open')} ${entry.copy[language].navigationLabel ?? entry.copy[language].title}`} onClick={() => setOpen(current => ({ ...current, [root]: !expanded }))}><span className="directory-icon" aria-hidden="true">▣</span></button> : <span className="directory-static-icon" aria-hidden="true">▣</span>}
            <Link className="directory-label" href={routes.content(root, language)} aria-current={pathname === routes.content(root, language) ? 'page' : undefined} onClick={rememberPosition}>{entry.copy[language].navigationLabel ?? entry.copy[language].title}</Link>
          </div>
          {children.length > 0 && <ul className="directory-children" id={`directory-${root}`} data-collapsed={!expanded} aria-hidden={!expanded} inert={!expanded}>
            {children.map(id => {
              const child = content.find(item => item.id === id)!
              return <li className="directory-child" key={id}><span className="directory-file-icon" aria-hidden="true">□</span><Link className="directory-label" href={routes.content(id, language)} onClick={rememberPosition}>{child.copy[language].navigationLabel ?? child.copy[language].title}</Link></li>
            })}
          </ul>}
        </li>
      })}
    </ul></nav> : <CyberneticTree language={language} />}
  </section>
}
