'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { usePreferences } from '@/lib/preferences'
import { statusValues, wishesByStatus, validWishes, type ContactStatus as StatusValue, type ContactWish } from '@/lib/contact'
import { TreeRoots, TreeTrunk, TreeBranches, TreeLeaves } from '@/components/tree/CyberneticTree'
import { TreeSoil } from '@/components/tree/TreeSoil'
import { InformationFlow } from '@/components/tree/InformationFlow'
import { useTreeReconstruction } from '@/components/tree/useTreeReconstruction'
import './contact.css'

type Phase = 'IDLE' | 'EDITING' | 'SENDING' | 'SUCCESS' | 'ERROR'
type Status = StatusValue | ''
const config = { treeWidth: 320, treeOffset: 220, diamondWidth: 650, diamondHeight: 1100, stroke: 1, floatAmplitude: 8, floatDuration: 8, transmissionDuration: 3.6, glow: .65 } as const
const copy = {
  fr: { title: 'CONTACT', status: 'Vous êtes...', categories: ['Artiste/Chercheur', 'Organisation', 'Autre'], wishes: 'Vous souhaitez...', wishLabels: { collaboration: 'Proposer une collaboration', membership: 'Devenir membre', partnership: 'Devenir partenaire', experiment: 'Participer à une expérimentation', questions: 'Poser une/des question(s)' }, optional: 'facultatif', email: 'Adresse email', message: 'Message', transmit: 'TRANSMETTRE', sending: 'TRANSMISSION EN COURS', success: ['MESSAGE', 'TRANSMIS'], newMessage: 'NOUVEAU MESSAGE', required: 'Renseignez les champs obligatoires, une adresse email valide et au moins un souhait.', unavailable: "L'envoi est indisponible pour le moment. Votre message est conservé ; réessayez plus tard.", failure: "L'envoi a échoué. Votre message est conservé ; réessayez.", retry: 'RÉESSAYER' },
  en: { title: 'CONTACT', status: 'You are...', categories: ['Artist/Researcher', 'Organisation', 'Other'], wishes: 'You would like to...', wishLabels: { collaboration: 'Propose a collaboration', membership: 'Become a member', partnership: 'Become a partner', experiment: 'Participate in an experiment', questions: 'Ask question(s)' }, optional: 'optional', email: 'Email address', message: 'Message', transmit: 'TRANSMIT', sending: 'SENDING MESSAGE', success: ['MESSAGE', 'TRANSMITTED'], newMessage: 'NEW MESSAGE', required: 'Complete the required fields, enter a valid email address and select at least one request.', unavailable: 'Sending is currently unavailable. Your message is preserved; please try again later.', failure: 'Sending failed. Your message is preserved; please try again.', retry: 'TRY AGAIN' },
} as const


function ContactStatus({ value, onChange, invalid }: { value: Status; onChange: (value: Status) => void; invalid: boolean }) {
  const { language } = usePreferences()
  const t = copy[language]
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => { if (menu.current) { menu.current.open = false; menu.current.querySelector('summary')?.focus() } }
  return <details className="contact-status" ref={menu} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false }} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); close() } }}>
    <summary aria-invalid={invalid} aria-label={`${t.status} ${value ? t.categories[statusValues.indexOf(value)] : ''}`}>{value ? t.categories[statusValues.indexOf(value)] : t.status}</summary>
    <fieldset className="contact-status-options"><legend className="sr-only">{t.status}</legend>{statusValues.map((status, index) => <label key={status}>
      <input type="radio" name="contact-status" value={status} checked={value === status} onChange={() => onChange(status)} onClick={close} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); onChange(status); close() } }} />
      <span>{t.categories[index]}</span>
    </label>)}</fieldset>
  </details>
}

function ContactWishes({ status, values, onChange, invalid }: { status: Status; values: ContactWish[]; onChange: (value: ContactWish) => void; invalid: boolean }) {
  const { language } = usePreferences()
  const t = copy[language]
  return <details className="contact-status" onToggle={event => { if (!status) event.currentTarget.open = false }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false }} onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus() } }}>
    <summary aria-invalid={invalid} aria-disabled={!status} onClick={event => { if (!status) event.preventDefault() }}>{values.length ? values.map(value => t.wishLabels[value]).join(', ') : t.wishes}</summary>
    <fieldset className="contact-status-options"><legend className="sr-only">{t.wishes}</legend>{status && wishesByStatus[status].map(value => <label key={value}>
      <input type="checkbox" name="contact-wishes" value={value} checked={values.includes(value)} onChange={() => onChange(value)} />
      <span>{t.wishLabels[value]}</span>
    </label>)}</fieldset>
  </details>
}

export function ContactTree({ side, received }: { side: 'sender' | 'receiver'; received: boolean }) {
  const { language } = usePreferences()
  const reconstruction = useTreeReconstruction(false, { autoIntervalMs: 4000, autoOnce: true, initialDelayMs: 2000, growBranchesDown: true })
  return <div ref={reconstruction.root} className={`contact-tree contact-tree--${side}${received ? ' contact-tree--received' : ''}`} aria-hidden="true" style={{ '--tree-width': `${config.treeWidth}px`, '--tree-offset': `${config.treeOffset}px` } as React.CSSProperties}>
    <svg viewBox="0 0 1200 1640" focusable="false">
      <TreeRoots language={language} onSelect={() => {}} />
      <TreeTrunk onMissionSelect={() => {}} missionAvailable={false} />
      <TreeBranches language={language} onSelect={() => {}} />
      <TreeLeaves />
      <TreeSoil language={language} phase="idle" available={false} onSelect={() => {}} onClose={() => {}} />
      <InformationFlow paused={false} />
    </svg>
  </div>
}

export function FloatingContactLeaf({ children, still }: { children: React.ReactNode; still: boolean }) {
  return <div className={`floating-contact-leaf${still ? ' floating-contact-leaf--still' : ''}`} style={{ '--leaf-width': `${config.diamondWidth}px`, '--leaf-height': `${config.diamondHeight}px`, '--float-amplitude': `${config.floatAmplitude}px`, '--float-duration': `${config.floatDuration}s`, '--leaf-stroke': `${config.stroke}px` } as React.CSSProperties}>
    <svg className="contact-diamond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 L100 50 L50 100 L0 50 Z" /></svg>
    <div className="contact-leaf-content">{children}</div>
  </div>
}

function ContactSelection({ name, label, value, options, onChange, placeholder }: { name: string; label: string; placeholder?: string; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  const { language } = usePreferences()
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => { if (menu.current) { menu.current.open = false; menu.current.querySelector('summary')?.focus() } }
  return <details className="contact-status" ref={menu} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false }} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); close() } }}>
    <summary aria-label={`${label}${value ? ` : ${options.find(option => option.value === value)?.label}` : ''}`}>{options.find(option => option.value === value)?.label ?? placeholder ?? (language === 'fr' ? 'Sélectionner' : 'Select')}</summary>
    <fieldset className="contact-status-options"><legend className="sr-only">{label}</legend>{options.map(option => <label key={option.value}>
      <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} onClick={close} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); onChange(option.value); close() } }} />
      <span>{option.label}</span>
    </label>)}</fieldset>
  </details>
}

function ExperimentSelections({ experiment, participation, onExperiment, onParticipation }: { experiment: string; participation: string; onExperiment: (value: string) => void; onParticipation: (value: string) => void }) {
  const { language } = usePreferences()
  return <>
    <ContactSelection name="contact-experiment" placeholder={language === 'fr' ? 'Sélectionner l’expérimentation' : 'Select'} label={language === 'fr' ? 'Sélectionner l’expérimentation' : 'Select an experiment'} value={experiment} options={[{ value: 'hacking-connection', label: 'HACKING CONNECTION' }]} onChange={onExperiment} />
    {experiment && <ContactSelection name="contact-participation" placeholder={language === 'fr' ? 'Vous êtes' : 'You are'} label={language === 'fr' ? 'Sélectionner Couple ou Solo' : 'Select Couple or Solo'} value={participation} options={[{ value: 'couple', label: 'Couple' }, { value: 'solo', label: 'Solo' }]} onChange={onParticipation} />}
  </>
}

export function ContactForm({ phase, status, wishes, email, message, error, onStatus, onWishes, onEmail, onMessage, onSubmit, experiment, participation, onExperiment, onParticipation }: { phase: Phase; status: Status; wishes: ContactWish[]; email: string; message: string; error: string; onStatus: (value: Status) => void; onWishes: (value: ContactWish) => void; onEmail: (value: string) => void; onMessage: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; experiment: string; participation: string; onExperiment: (value: string) => void; onParticipation: (value: string) => void }) {
  const { language } = usePreferences()
  const t = copy[language]
  return <form className="contact-form" onSubmit={onSubmit} noValidate>
    <h1>{t.title}</h1>
    <ContactStatus value={status} onChange={onStatus} invalid={Boolean(error && !status)} />
    <ContactWishes status={status} values={wishes} onChange={onWishes} invalid={Boolean(error && !wishes.length)} />
    {status === 'other' && wishes.includes('experiment') && <ExperimentSelections experiment={experiment} participation={participation} onExperiment={onExperiment} onParticipation={onParticipation} />}
    {(!(status === 'other' && wishes.includes('experiment')) || (experiment && participation)) && <>
    <label className="contact-email-label" htmlFor="contact-email"><span aria-hidden="true">▸</span>{t.email}</label>
    <input id="contact-email" type="email" autoComplete="email" required value={email} onChange={event => onEmail(event.target.value)} aria-invalid={Boolean(error && !email)} />
    <label className="sr-only" htmlFor="contact-message">{language === 'fr' ? 'Taper le message ici' : 'Type message here'}</label>
    <div className="contact-message-field">
      <textarea id="contact-message" rows={3} maxLength={5000} required value={message} onChange={event => onMessage(event.target.value)} aria-invalid={Boolean(error && !message.trim())} />
      {!message && <span className="contact-message-hint" aria-hidden="true">{language === 'fr' ? 'Taper le message ici' : 'Type message here'}</span>}
    </div>
    {error && <p className="contact-error" role="alert">{error}</p>}
    <button type="submit" disabled={phase === 'SENDING'}>{phase === 'SENDING' ? t.sending : phase === 'ERROR' ? t.retry : t.transmit}</button>
    </>}
  </form>
}

export function TransmissionConfirmation({ onReset }: { onReset: () => void }) {
  const { language } = usePreferences()
  const t = copy[language]
  return <div className="contact-confirmation" role="status"><h1>{t.success[0]}<br />{t.success[1]}</h1><button type="button" onClick={onReset}>{t.newMessage}</button></div>
}

export function TransmissionSignal({ active, reduced, disabled, stage }: { active: boolean; reduced: boolean; disabled: boolean; stage: HTMLElement | null }) {
  const [points, setPoints] = useState<[number, number, number, number] | null>(null)
  useEffect(() => {
    if (!stage) return
    const update = () => {
      const base = stage.getBoundingClientRect()
      const sender = stage.querySelector('.contact-tree--sender')?.getBoundingClientRect()
      const receiver = stage.querySelector('.contact-tree--receiver')?.getBoundingClientRect()
      if (sender && receiver) setPoints([sender.left + sender.width / 2 - base.left, sender.top + sender.height * .35 - base.top, receiver.left + receiver.width / 2 - base.left, receiver.top + receiver.height * .35 - base.top])
    }
    const observer = new ResizeObserver(update)
    observer.observe(stage)
    update()
    return () => observer.disconnect()
  }, [stage])
  if (!active || disabled || !points) return null
  if (reduced) return <div className="contact-signal-reduced" aria-hidden="true" />
  const [x1, y1, x2, y2] = points
  const path = `M${x1} ${y1 - 70} L${x1} ${y1} C${x1 + (x2 - x1) * .28} ${y1 - 90},${x1 + (x2 - x1) * .72} ${y2 - 90},${x2} ${y2} L${x2} ${y2 - 70}`
  return <svg className="contact-signal" aria-hidden="true"><path id="contact-signal-path" d={path} fill="none" stroke="none" /><rect width="6" height="6" fill="currentColor"><animateMotion dur={`${config.transmissionDuration}s`} fill="freeze" path={path} /></rect></svg>
}

function useContactModel() {
  const { language, mode } = usePreferences()
  const [phase, setPhase] = useState<Phase>('IDLE')
  const [status, setStatus] = useState<Status>('')
  const [wishes, setWishes] = useState<ContactWish[]>([])
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [experiment, setExperiment] = useState('')
  const [participation, setParticipation] = useState('')
  const needsExperiment = status === 'other' && wishes.includes('experiment')
  useEffect(() => { if (!needsExperiment) { setExperiment(''); setParticipation('') } }, [needsExperiment])
  const changeExperiment = (value: string) => { setExperiment(value); setParticipation(''); setError('') }
  const changeParticipation = (value: string) => { setParticipation(value); setError('') }
  const [error, setError] = useState('')
  const [received, setReceived] = useState(false)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [motion, setMotion] = useState<'standard' | 'reduced' | 'disabled'>('standard')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotion(document.documentElement.dataset.motion === 'off' ? 'disabled' : media.matches ? 'reduced' : 'standard')
    media.addEventListener('change', update); update()
    return () => { media.removeEventListener('change', update); if (timer.current) clearTimeout(timer.current) }
  }, [])
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (phase === 'SENDING') return
    if (needsExperiment && (experiment !== 'hacking-connection' || !['couple', 'solo'].includes(participation))) { setError(copy[language].required); setPhase('ERROR'); return }
    if (!status || !validWishes(status, wishes) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (mode === 'dynamic' && !message.trim())) { setError(copy[language].required); setPhase('ERROR'); setStep(!status ? 1 : !wishes.length ? 2 : 3); return }
    setError(''); setPhase('SENDING')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status, wishes, email, message, mode, ...(needsExperiment ? { experiment, participation } : {}) }) })
      if (!response.ok) { setError(response.status === 503 ? copy[language].unavailable : copy[language].failure); setPhase('ERROR'); setStep(3); return }
      setPhase('SUCCESS')
      if (motion === 'disabled') setReceived(true)
      else timer.current = setTimeout(() => setReceived(true), (motion === 'reduced' ? 1 : config.transmissionDuration * .85) * 1000)
    } catch { setError(copy[language].failure); setPhase('ERROR'); setStep(3) }
  }
  const reset = () => { if (timer.current) clearTimeout(timer.current); setReceived(false); setStatus(''); setWishes([]); setEmail(''); setMessage(''); setError(''); setStep(1); setPhase('IDLE') }
  const changeStatus = (value: Status) => { setStatus(value); setWishes(current => value ? current.filter(wish => wishesByStatus[value].includes(wish)) : []); setError(''); setPhase('EDITING') }
  const changeWishes = (value: ContactWish) => { setWishes(current => current.includes(value) ? current.filter(wish => wish !== value) : [...current, value]); setError(''); setPhase('EDITING') }
  const changeEmail = (value: string) => { setEmail(value); setError(''); setPhase('EDITING') }
  const changeMessage = (value: string) => { setMessage(value); setError(''); setPhase('EDITING') }
  return { language, phase, status, wishes, email, message, error, received, motion, step, setStep, changeStatus, changeWishes, changeEmail, changeMessage, submit, reset, experiment, participation, needsExperiment, changeExperiment, changeParticipation }
}

type ContactModel = ReturnType<typeof useContactModel>

export function DynamicContact({ model }: { model: ContactModel }) {
  const { language, phase, status, wishes, email, message, error, received, motion, changeStatus, changeWishes, changeEmail, changeMessage, submit, reset } = model
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [stage, setStage] = useState<HTMLElement | null>(null)
  return <section className="contact-transmission" aria-label={copy[language].title} data-phase={phase} data-motion={motion} ref={setStage}>
    <ContactTree side="sender" received={false} />
    <div className="contact-leaf-wrap" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false) }}>
      <FloatingContactLeaf still={motion !== 'standard' || hovered || focused || phase === 'SENDING'}>{phase === 'SUCCESS' ? <TransmissionConfirmation onReset={reset} /> : <ContactForm experiment={model.experiment} participation={model.participation} onExperiment={model.changeExperiment} onParticipation={model.changeParticipation} phase={phase} status={status} wishes={wishes} email={email} message={message} error={error} onStatus={changeStatus} onWishes={changeWishes} onEmail={changeEmail} onMessage={changeMessage} onSubmit={submit} />}</FloatingContactLeaf>
    </div>
    <ContactTree side="receiver" received={received} />
    <TransmissionSignal active={phase === 'SUCCESS'} reduced={motion === 'reduced'} disabled={motion === 'disabled'} stage={stage} />
  </section>
}

export function StaticContact({ model }: { model: ContactModel }) {
  const { language, phase, status, wishes, email, message, error, step, setStep, changeStatus, changeWishes, changeEmail, changeMessage, submit, reset } = model
  const t = copy[language]
  const next = () => {
    if (!status || (step === 2 && !wishes.length)) return
    setStep(step === 1 ? 2 : 3)
    requestAnimationFrame(() => document.getElementById(step === 1 ? 'static-contact-wish-0' : 'static-contact-email')?.focus())
  }
  return <article className="static-contact editorial-page" data-phase={phase}>
    <header className="editorial-header"><h1>{t.title}</h1></header>
    <div className="static-contact-center">
      {phase === 'SUCCESS' ? <div className="static-contact-success" role="status"><p>{t.success.join(' ')}</p><button type="button" onClick={reset}>{t.newMessage}</button></div> : step === 1 ? <div className="static-contact-choices">
        <fieldset><legend className="static-contact-legend">{t.status}</legend>{statusValues.map((value, index) => <label className="static-contact-category" key={value}>
          <input type="radio" name="static-contact-status" value={value} checked={status === value} onChange={() => changeStatus(value)} />
          <span>{t.categories[index]}</span>
        </label>)}</fieldset>
        <button type="button" className="static-contact-action" disabled={!status} onClick={next}>{language === 'fr' ? 'CONTINUER' : 'CONTINUE'}</button>
      </div> : step === 2 ? <div className="static-contact-choices">
        <fieldset><legend className="static-contact-legend">{t.wishes}</legend>{status && wishesByStatus[status].map((value, index) => <label className="static-contact-category" key={value}>
          <input id={`static-contact-wish-${index}`} type="checkbox" name="static-contact-wishes" value={value} checked={wishes.includes(value)} onChange={() => changeWishes(value)} />
          <span>{t.wishLabels[value]}</span>
        </label>)}</fieldset>
        <button type="button" className="static-contact-action" disabled={!wishes.length} onClick={next}>{language === 'fr' ? 'CONTINUER' : 'CONTINUE'}</button>
      </div> : <form className="static-contact-fields" onSubmit={submit} noValidate>
        <>{model.needsExperiment && <ExperimentSelections experiment={model.experiment} participation={model.participation} onExperiment={model.changeExperiment} onParticipation={model.changeParticipation} />}{(!model.needsExperiment || (model.experiment && model.participation)) && <><label htmlFor="static-contact-email">{t.email}</label>
        <input id="static-contact-email" type="email" autoComplete="email" required value={email} onChange={event => changeEmail(event.target.value)} aria-invalid={Boolean(error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))} />
        <label htmlFor="static-contact-message">{language === 'fr' ? 'Taper le message ici' : 'Type message here'} ({t.optional})</label>
        <textarea id="static-contact-message" rows={4} maxLength={5000} value={message} onChange={event => changeMessage(event.target.value)} />
        {error && <p className="contact-error" role="alert">{error}</p>}
        <button className="static-contact-action" type="submit" disabled={phase === 'SENDING'}>{phase === 'SENDING' ? t.sending : phase === 'ERROR' ? t.retry : t.transmit}</button></>}</>
      </form>}
    </div>
  </article>
}

export function ContactTransmission() {
  const { mode } = usePreferences()
  const model = useContactModel()
  return mode === 'static' ? <StaticContact model={model} /> : <DynamicContact model={model} />
}
