'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { usePreferences } from '@/lib/preferences'
import { TreeRoots, TreeTrunk, TreeBranches, TreeLeaves } from '@/components/tree/CyberneticTree'
import { TreeSoil } from '@/components/tree/TreeSoil'
import { InformationFlow } from '@/components/tree/InformationFlow'
import { useTreeReconstruction } from '@/components/tree/useTreeReconstruction'
import './contact.css'

type Phase = 'IDLE' | 'EDITING' | 'SENDING' | 'SUCCESS' | 'ERROR'
type Status = 'artist-researcher' | 'association' | 'institution' | 'other' | ''
const config = { treeWidth: 320, treeOffset: 220, diamondWidth: 650, diamondHeight: 1100, stroke: 1, floatAmplitude: 8, floatDuration: 8, transmissionDuration: 3.6, glow: .65 } as const
const copy = {
  fr: { title: 'CONTACT', status: 'Vous êtes...', categories: ['Artiste/Chercheur', 'Association', 'Institution', 'Autre'], email: 'Adresse email', message: 'Message', transmit: 'TRANSMETTRE', sending: 'TRANSMISSION EN COURS', success: ['MESSAGE', 'TRANSMIS'], newMessage: 'NOUVEAU MESSAGE', required: 'Renseignez le statut, une adresse email valide et un message.', unavailable: "L'envoi est indisponible pour le moment. Votre message est conservé ; réessayez plus tard.", failure: "L'envoi a échoué. Votre message est conservé ; réessayez.", retry: 'RÉESSAYER' },
  en: { title: 'CONTACT', status: 'You are...', categories: ['Artist/Researcher', 'Association', 'Institution', 'Other'], email: 'Email address', message: 'Message', transmit: 'TRANSMIT', sending: 'SENDING MESSAGE', success: ['MESSAGE', 'TRANSMITTED'], newMessage: 'NEW MESSAGE', required: 'Select a status, enter a valid email address and a message.', unavailable: 'Sending is currently unavailable. Your message is preserved; please try again later.', failure: 'Sending failed. Your message is preserved; please try again.', retry: 'TRY AGAIN' },
} as const
const statusValues = ['artist-researcher', 'association', 'institution', 'other'] as const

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

export function ContactForm({ phase, status, email, message, error, onStatus, onEmail, onMessage, onSubmit }: { phase: Phase; status: Status; email: string; message: string; error: string; onStatus: (value: Status) => void; onEmail: (value: string) => void; onMessage: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const { language } = usePreferences()
  const t = copy[language]
  return <form className="contact-form" onSubmit={onSubmit} noValidate>
    <h1>{t.title}</h1>
    <ContactStatus value={status} onChange={onStatus} invalid={Boolean(error && !status)} />
    <label className="contact-email-label" htmlFor="contact-email"><span aria-hidden="true">▸</span>{t.email}</label>
    <input id="contact-email" type="email" autoComplete="email" required value={email} onChange={event => onEmail(event.target.value)} aria-invalid={Boolean(error && !email)} />
    <label className="sr-only" htmlFor="contact-message">{language === 'fr' ? 'Taper le message ici' : 'Type message here'}</label>
    <div className="contact-message-field">
      <textarea id="contact-message" rows={3} maxLength={5000} required value={message} onChange={event => onMessage(event.target.value)} aria-invalid={Boolean(error && !message.trim())} />
      {!message && <span className="contact-message-hint" aria-hidden="true">{language === 'fr' ? 'Taper le message ici' : 'Type message here'}</span>}
    </div>
    {error && <p className="contact-error" role="alert">{error}</p>}
    <button type="submit" disabled={phase === 'SENDING'}>{phase === 'SENDING' ? t.sending : phase === 'ERROR' ? t.retry : t.transmit}</button>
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
  const { language } = usePreferences()
  const [phase, setPhase] = useState<Phase>('IDLE')
  const [status, setStatus] = useState<Status>('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [received, setReceived] = useState(false)
  const [step, setStep] = useState<1 | 2>(1)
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
    if (!status || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) { setError(copy[language].required); setPhase('ERROR'); setStep(2); return }
    setError(''); setPhase('SENDING')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status, email, message }) })
      if (!response.ok) { setError(response.status === 503 ? copy[language].unavailable : copy[language].failure); setPhase('ERROR'); setStep(2); return }
      setPhase('SUCCESS')
      if (motion === 'disabled') setReceived(true)
      else timer.current = setTimeout(() => setReceived(true), (motion === 'reduced' ? 1 : config.transmissionDuration * .85) * 1000)
    } catch { setError(copy[language].failure); setPhase('ERROR'); setStep(2) }
  }
  const reset = () => { if (timer.current) clearTimeout(timer.current); setReceived(false); setStatus(''); setEmail(''); setMessage(''); setError(''); setStep(1); setPhase('IDLE') }
  const changeStatus = (value: Status) => { setStatus(value); setError(''); setPhase('EDITING') }
  const changeEmail = (value: string) => { setEmail(value); setStep(2); setError(''); setPhase('EDITING') }
  const changeMessage = (value: string) => { setMessage(value); setStep(2); setError(''); setPhase('EDITING') }
  return { language, phase, status, email, message, error, received, motion, step, setStep, changeStatus, changeEmail, changeMessage, submit, reset }
}

type ContactModel = ReturnType<typeof useContactModel>

export function DynamicContact({ model }: { model: ContactModel }) {
  const { language, phase, status, email, message, error, received, motion, changeStatus, changeEmail, changeMessage, submit, reset } = model
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [stage, setStage] = useState<HTMLElement | null>(null)
  return <section className="contact-transmission" aria-label={copy[language].title} data-phase={phase} data-motion={motion} ref={setStage}>
    <ContactTree side="sender" received={false} />
    <div className="contact-leaf-wrap" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false) }}>
      <FloatingContactLeaf still={motion !== 'standard' || hovered || focused || phase === 'SENDING'}>{phase === 'SUCCESS' ? <TransmissionConfirmation onReset={reset} /> : <ContactForm phase={phase} status={status} email={email} message={message} error={error} onStatus={changeStatus} onEmail={changeEmail} onMessage={changeMessage} onSubmit={submit} />}</FloatingContactLeaf>
    </div>
    <ContactTree side="receiver" received={received} />
    <TransmissionSignal active={phase === 'SUCCESS'} reduced={motion === 'reduced'} disabled={motion === 'disabled'} stage={stage} />
  </section>
}

export function StaticContact({ model }: { model: ContactModel }) {
  const { language, phase, status, email, message, error, step, setStep, changeStatus, changeEmail, changeMessage, submit, reset } = model
  const t = copy[language]
  const next = () => {
    if (!status) return
    setStep(2)
    requestAnimationFrame(() => document.getElementById('static-contact-email')?.focus())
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
      </div> : <form className="static-contact-fields" onSubmit={submit} noValidate>
        <label htmlFor="static-contact-email">{t.email}</label>
        <input id="static-contact-email" type="email" autoComplete="email" required value={email} onChange={event => changeEmail(event.target.value)} aria-invalid={Boolean(error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))} />
        <label htmlFor="static-contact-message">{language === 'fr' ? 'Taper le message ici' : 'Type message here'}</label>
        <textarea id="static-contact-message" rows={4} maxLength={5000} required value={message} onChange={event => changeMessage(event.target.value)} aria-invalid={Boolean(error && !message.trim())} />
        {error && <p className="contact-error" role="alert">{error}</p>}
        <button className="static-contact-action" type="submit" disabled={phase === 'SENDING'}>{phase === 'SENDING' ? t.sending : phase === 'ERROR' ? t.retry : t.transmit}</button>
      </form>}
    </div>
  </article>
}

export function ContactTransmission() {
  const { mode } = usePreferences()
  const model = useContactModel()
  return mode === 'static' ? <StaticContact model={model} /> : <DynamicContact model={model} />
}
