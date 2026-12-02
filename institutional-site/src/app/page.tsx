'use client'
import Link from 'next/link'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
export default function Home() { const { language, setMode } = usePreferences(); return <section className="landing"><p className="eyebrow">{ui[language].selectMode}</p><h1>SYSTEM<br/>SELF</h1><div className="mode-choices"><Link href={routes.static} onClick={() => setMode('static')}>{ui[language].static} ↗</Link><Link href={routes.dynamic} onClick={() => setMode('dynamic')}>{ui[language].dynamic} ↗</Link></div></section> }
