'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { ui } from '@/i18n/ui'
import { ModeView } from '@/components/ModeView'

export default function Home() {
  const { language, setMode, mode, navigationOpen } = usePreferences()
  const t = ui[language]
  const [wordIndex, setWordIndex] = useState(0)
  const [practiceIndex, setPracticeIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setWordIndex(index => (index + 1) % 4), 1500)
    const practiceTimer = window.setInterval(() => setPracticeIndex(index => (index + 1) % (language === 'fr' ? 4 : 5)), 2500)
    return () => { window.clearInterval(timer); window.clearInterval(practiceTimer) }
  }, [language])
  const words = language === 'fr'
    ? ['COMMUNICATION', 'CONNEXION', 'RELATIONS', 'COMPREHENSION']
    : ['COMMUNICATING', 'CONNECTING', 'RELATING', 'UNITING']
  const rotating = <span className="hero-word" aria-live="off"><span key={`${language}-${wordIndex}`} className="hero-word-current">{words[wordIndex]}</span></span>
  const topics = language === 'fr'
    ? ['(Post)Humanisme', 'Cybernétique', 'Systémique']
    : ['(Post)Humanism', 'Cybernetics', 'Systems thinking']
  const practices = language === 'fr'
    ? ['artistiques', 'corporelles', 'spirituelles', 'expérimentales, sociales']
    : ['artistic', 'bodily', 'spiritual', 'social', 'experimental']
  if (navigationOpen) return <ModeView mode={mode} />
  return <section className="landing" aria-labelledby="landing-title">
    <div className="landing-heading">
      <h1 id="landing-title" className={`hero-title hero-title--${language}`}>
        {language === 'fr' ? <>
          <span className="hero-line hero-fr-desktop">EXPLORER DE NOUVELLES</span>
          <span className="hero-line hero-fr-desktop">FORMES DE {rotating}</span>
          <span className="hero-line hero-fr-mobile">EXPLORER DE</span>
          <span className="hero-line hero-fr-mobile">NOUVELLES FORMES</span>
          <span className="hero-line hero-fr-mobile">DE {rotating}</span>
        </> : <>
          <span className="hero-line">EXPLORING NEW WAYS</span>
          <span className="hero-line">OF {rotating}</span>
        </>}
      </h1>
      <p className="landing-practices">
        {language === 'fr' ? <><span>Pour de nouvelles pratiques</span>{' '}<span className="practice-word practice-word--fr"><i key={`${language}-${practiceIndex}`}>{practices[practiceIndex % practices.length]}</i></span></> : <><span>For new</span>{' '}<span className="practice-word practice-word--en"><i key={`${language}-${practiceIndex}`}>{practices[practiceIndex % practices.length]}</i></span>{' '}<span>practices</span></>}
      </p>
      <div className="landing-topics">{topics.map(topic => <span key={topic}>{topic}</span>)}</div>
    </div>
    <nav className="landing-navigation" aria-labelledby="mode-selection-title">
      <h2 id="mode-selection-title" className="eyebrow">{t.selectMode}<span aria-hidden="true">_</span></h2>
      <div className="mode-choices">
        <Link href={routes.mode('static', language)} onClick={() => setMode('static')}><strong>{t.static}</strong></Link>
        <Link href={routes.mode('dynamic', language)} onClick={() => setMode('dynamic')}><strong>{t.dynamic}</strong></Link>
      </div>
    </nav>
  </section>
}
