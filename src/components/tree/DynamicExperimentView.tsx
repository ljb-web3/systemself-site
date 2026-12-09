import type { Language } from '@/content/schema'
import { staticExperiments } from '@/content/static'
import { TypedText } from '../TypedText'

export function DynamicExperimentView({ id, language, onBack }: { id: string; language: Language; onBack: () => void }) {
  const item = staticExperiments.find(item => item.id === id)
  if (!item) return null
  const copy = item.copy[language]
  const fr = language === 'fr'
  const title = `${fr ? 'EXPÉRIMENTATION' : 'EXPERIMENT'} ${item.id} — ${item.name}`
  return <article className="editorial-page dynamic-experiment" data-experiment-id={id}>
    <button className="editorial-back" type="button" onClick={onBack}>← {fr ? 'Retour à l’arbre' : 'Back to tree'}</button>
    <header className="editorial-header"><h1><span className="dynamic-experiment-title-desktop"><TypedText text={title} mutedPrefix={`${fr ? 'EXPÉRIMENTATION' : 'EXPERIMENT'} ${item.id}`} /></span><span className="dynamic-experiment-title-mobile"><span className="dynamic-experiment-label">{fr ? 'EXPÉRIMENTATION' : 'EXPERIMENT'} {item.id}</span><span>{item.name}</span></span></h1></header>
    <div className="experiment-meta"><span>{item.year}</span><span>{copy.audience}</span><span>{copy.format}</span></div>
    {copy.paragraphs.map((text, index) => <p className="editorial-paragraph" key={index}>{text.split(/(SYSTEMSELF\.XYZ|SYSTEM SELF\.ART)/g).map((part, i) => part === 'SYSTEMSELF.XYZ' || part === 'SYSTEM SELF.ART' ? <a key={i} href={item.href} target="_blank" rel="noopener noreferrer">{part}</a> : part)}</p>)}
    <a className="dynamic-experiment-link" href={item.href} target="_blank" rel="noopener noreferrer">{item.name} ↗</a>
  </article>
}
