'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'
import { staticApproaches, staticApproachesConclusion, staticContent, staticExperiments, staticGroups, staticHref, type StaticContentId } from '@/content/static'
import { staticHistory } from '@/content/static-history'
import { BrandText } from './BrandText'
import { StaticIllustration } from './StaticIllustrations'
import { TypedText } from './TypedText'
import { DynamicBabelTower } from './tree/DynamicBabelTower'

export function StaticDescriptionsRedirect({ active = false }: { active?: boolean }) {
  const { language } = usePreferences()
  const router = useRouter()
  const id = active ? 'ongoing' : 'descriptions'
  useEffect(() => { router.replace(staticHref(id, language)) }, [id, language, router])
  return <StaticContentView id={id} />
}

export function StaticContentView({ id, dynamic = false, onBack }: { id: StaticContentId; dynamic?: boolean; onBack?: () => void }) {
  const { language } = usePreferences()
  const fr = language === 'fr'
  const [motionPaused, setMotionPaused] = useState(false)
  const copy = staticContent[id][language]
  const group = staticGroups.find(group => group.root === id || group.children.includes(id)) ?? { root: id, children: [] }
  const parent = id === 'hacking-connection' ? 'ongoing' : group.root === id ? undefined : group.root
  const children = parent ? [] : group.children
  const inlineText = (text: string) => {
    if (id === 'ongoing' || id === 'hacking-connection') return text.split(/(HACKING CONNECTION(?: \/ LIVE)?)/g).map((part, index) => part.startsWith('HACKING CONNECTION') ? <strong key={index}>{part}</strong> : <BrandText key={index} text={part} />)
    if (text === "L'histoire de SYSTEM SELF reste à écrire ensemble.") return <em>{text}</em>
    if (id === 'mission' || id === 'concept') return text.split(/(SYSTEM SELF)/g).map((part, index) => part === 'SYSTEM SELF' ? <strong key={index}>{part}</strong> : part)
    if (id === 'actions') return text.split(/(SYSTEM SELF|sphère publique|sphère privée|associations|institutions culturelles|chercheurs|artistes|technologistes|public sphere|private sphere|cultural institutions|researchers|artists|technologists)/g).map((part, index) => part === 'SYSTEM SELF' ? <em key={index}>{part}</em> : /^(sphère publique|sphère privée|associations|institutions culturelles|chercheurs|artistes|technologistes|public sphere|private sphere|cultural institutions|researchers|artists|technologists)$/.test(part) ? <strong key={index}>{part}</strong> : part)
    if (id === 'descriptions') return text.split(/(SYSTEMSELF\.XYZ|SYSTEM SELF\.ART)/g).map((part, index) => part === 'SYSTEMSELF.XYZ' || part === 'SYSTEM SELF.ART' ? <a key={index} href={part === 'SYSTEMSELF.XYZ' ? 'https://systemself.xyz' : 'https://systemself.art'} target="_blank" rel="noopener noreferrer">{part}</a> : part)
    return <BrandText text={text} />
  }
  const paragraphs = (items?: string[]) => items?.map((text, index) => <p className={`editorial-paragraph${id === 'actions' && text.startsWith('SYSTEM SELF') ? ' static-action-statement' : ''}`} key={index}>{inlineText(text)}</p>)
  const experimentName = (name: string, number: string) => `${name} — ${fr ? 'EXPÉRIMENTATION' : 'EXPERIMENT'} ${number}`
  const mobileParagraph = (text: string, marker: string) => {
    const position = text.indexOf(marker)
    return position < 0 ? inlineText(text) : <>{inlineText(text.slice(0, position).trim())}{' '}<span className="static-mobile-paragraph">{inlineText(text.slice(position))}</span></>
  }
  const missionParagraphs = copy.paragraphs ?? []
  const internetMarker = fr ? 'À l’ère d’Internet' : 'In the age of the Internet'
  const internetPosition = missionParagraphs[0]?.indexOf(internetMarker) ?? -1

  return <article className={`editorial-page static-editorial${dynamic ? ' dynamic-editorial' : ''}`} data-content-id={id} data-signals-paused={motionPaused}>
    {onBack ? <button className="editorial-back" type="button" onClick={onBack}><span aria-hidden="true">←</span> {fr ? 'Retour à l’arbre' : 'Back to tree'}</button> : <Link className="editorial-back" href={routes.mode('static', language)}><span aria-hidden="true">←</span> {fr ? 'Retour à l’arborescence' : 'Back to directory'}</Link>}
    {!dynamic && <nav className="static-breadcrumb" aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'}>
      <Link className="static-mobile-return" href={routes.mode('static', language)}>{fr ? 'Retour à l’arborescence' : 'Back to directory'}</Link>
      {parent && <><Link href={staticHref(parent, language)}>{staticContent[parent][language].navigationLabel}</Link><span aria-hidden="true">/</span></>}
      <span aria-current="page">{copy.navigationLabel}</span>
    </nav>}
    <header className="editorial-header"><h1>{dynamic ? <TypedText text={copy.title} /> : <BrandText text={copy.title} />}</h1></header>
    {id === 'introduction' && <nav className="static-intro-links" aria-label={fr ? 'Comprendre SYSTEM SELF' : 'Understanding SYSTEM SELF'}>
      <p>{fr ? 'Pour comprendre SYSTEM SELF, c’est ' : 'To understand SYSTEM SELF, start '}<Link href={staticHref('concept', language)}>{fr ? 'ICI' : 'HERE'}</Link></p>
      <p>{fr ? 'Pour comprendre ce que fait SYSTEM SELF, c’est ' : 'To understand what SYSTEM SELF does, start '}<Link href={staticHref('actions', language)}>{fr ? 'ICI' : 'HERE'}</Link></p>
    </nav>}
    {id === 'concept' ? <>
      {paragraphs(copy.paragraphs?.slice(0, 1))}
      <blockquote className="static-quote"><p lang="en">“We May Be in This Together, but We Are Not All Human and We Are Not One and the Same</p><cite>Rosi Braidotti</cite></blockquote>
      <div className="static-concept-layout"><div className="static-concept-copy">
        {paragraphs(copy.paragraphs?.slice(1, 8))}
      </div><div className="static-concept-human"><StaticIllustration kind="human" dynamic={dynamic} /></div></div>
      {paragraphs(copy.paragraphs?.slice(8))}
      {dynamic && <button className="human-motion-control" type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(value => !value)}>{fr ? (motionPaused ? "Reprendre l'animation" : "Suspendre l'animation") : (motionPaused ? 'Resume animation' : 'Pause animation')}</button>}
    </> : id === 'mission' ? <div className="static-mission-layout"><div className="static-mission-copy">
      <p className="editorial-paragraph">{mobileParagraph(internetPosition < 0 ? missionParagraphs[0] : missionParagraphs[0].slice(0, internetPosition).trim(), fr ? 'Si la punition divine' : 'If the divine punishment')}</p>
      {internetPosition >= 0 && <p className="editorial-paragraph">{inlineText(missionParagraphs[0].slice(internetPosition))}</p>}
      <p className="editorial-paragraph">{mobileParagraph(missionParagraphs[1], fr ? 'Vivre ensemble' : 'Is living together')}</p>
      {paragraphs(missionParagraphs.slice(2))}
    </div><div className="static-babel">{dynamic ? <DynamicBabelTower language={language} /> : <StaticIllustration kind="babel" />}</div></div> : paragraphs(copy.paragraphs)}
    {id === 'history' && <ol className="static-history">{staticHistory.map(event => {
      const item = event.copy[language]
      return <li key={event.date}><time dateTime={event.date}>{item.dateLabel}</time><h2><BrandText text={item.title} /></h2>{paragraphs(item.paragraphs)}</li>
    })}</ol>}
    {id === 'fields' && <>
      {staticApproaches[language].map((item, index) => <section className="editorial-section approach-section static-approach" key={item.title}><div className="static-approach-copy"><h2>{item.title}</h2>{paragraphs(item.paragraphs)}</div><StaticIllustration kind={(['brain', 'frame', 'vr'] as const)[index]} /></section>)}
      <div className="editorial-section static-framework">{paragraphs([staticApproachesConclusion[language]])}</div>
    </>}
    {id === 'experiments' && <ol className="history-timeline static-experiments">{staticExperiments.map(experiment => <li key={experiment.id}>
      <span className="history-year">{experiment.year}</span><div className="history-detail"><h2>{experimentName(experiment.name, experiment.id)}</h2>
        <p>{experiment.copy[language].format}</p><p><a href={experiment.href} target="_blank" rel="noopener noreferrer">{experiment.name.toLowerCase()} <span aria-hidden="true">↗</span><span className="sr-only"> — {experiment.name}, {fr ? 'nouvel onglet' : 'new tab'}</span></a></p><p>{experiment.copy[language].audience}</p>
      </div>
    </li>)}<li><span className="history-year">2027</span><div className="history-detail"><h2><Link href={staticHref('hacking-connection', language)}>{experimentName('HACKING CONNECTION', '02')}</Link></h2><p>{fr ? 'Hypnose, expérimentation sociale, technologie' : 'Hypnosis, social experimentation, technology'}</p><p>{fr ? 'Privée, publique ; particuliers' : 'Private, public; individuals'}</p></div></li></ol>}
    {id === 'ongoing' && <section className="editorial-section static-experiment-description">
      <h2><Link href={staticHref('hacking-connection', language)}>HACKING CONNECTION</Link></h2>
      {paragraphs(fr ? [
        'SYSTEM SELF s’intéresse ici à la dimension subjective et physiologique de la connexion humaine à travers les états modifiés de conscience et l’utilisation de dispositifs technologiques.',
        'L’hypnose y est envisagée comme un moyen de moduler notre expérience subjective et d’explorer de nouvelles formes de connexion interpersonnelle. La technologie, elle, intervient comme un outil d’observation des phénomènes physiologiques qui accompagnent ces expériences.',
        'À l’intersection de l’hypnose, de l’expérimentation sociale et de la technologie, HACKING CONNECTION se déploie sous deux formes complémentaires : PRIVATE et LIVE.',
      ] : [
        'SYSTEM SELF explores the subjective and physiological dimensions of human connection through altered states of consciousness and technological devices.',
        'Hypnosis offers a way to modulate our subjective experience and explore new forms of interpersonal connection. Technology provides a tool for observing the physiological phenomena accompanying these experiences.',
        'At the intersection of altered states of consciousness, social experimentation and technology, HACKING CONNECTION takes two complementary forms: PRIVATE and LIVE.',
      ])}
    </section>}
    {id === 'hacking-connection' && <>
      <nav className="editorial-section editorial-links"><Link href={routes.content('contact', language)}><strong>{fr ? 'PARTICIPER À L’EXPÉRIMENTATION' : 'PARTICIPATE IN THE EXPERIMENT'}</strong><span aria-hidden="true">→</span></Link></nav>
      <p className="static-participation-hint">{fr ? 'Sélectionner « Autre » dans le formulaire de contact.' : 'Select “Other” in the contact form.'}</p>
      <section className="editorial-section">{paragraphs(fr ? [
        'HACKING CONNECTION / LIVE est aussi une conférence interactive associant présentation, hypnose collective et démonstrations technologiques, pensée comme un espace de découverte et d’échange ainsi qu’une introduction aux expérimentations conduites en privé.',
        'L’événement est ouvert à toutes et tous, en petit comité (places limitées).',
      ] : [
        'HACKING CONNECTION / LIVE is also an interactive conference combining a presentation, collective hypnosis and technological demonstrations: a space for discovery and discussion, and an introduction to the experiments conducted in private.',
        'The event is open to everyone, in a small group (limited places).',
      ])}<nav className="editorial-links"><Link href={routes.content('contact', language)}><strong>{fr ? 'S’INSCRIRE AU PROCHAIN ÉVÉNEMENT' : 'REGISTER FOR THE NEXT EVENT'}</strong><span aria-hidden="true">→</span></Link></nav></section>
    </>}
    {id === 'descriptions' && staticExperiments.map(experiment => <section className="editorial-section static-experiment-description" id={`experiment-${experiment.id}`} key={experiment.id}>
      <h2><span className="static-experiment-number">{fr ? 'EXPÉRIMENTATION' : 'EXPERIMENT'} {experiment.id}</span> — {inlineText(experiment.name)}</h2>{paragraphs(experiment.copy[language].paragraphs)}
    </section>)}
    {!dynamic && children.length > 0 && <nav className="editorial-section editorial-links" aria-label={fr ? 'Dans cette rubrique' : 'In this section'}>{children.map(child => <Link key={child} href={staticHref(child, language)}><strong>{staticContent[child][language].navigationLabel}</strong><span aria-hidden="true">→</span></Link>)}</nav>}
  </article>
}
