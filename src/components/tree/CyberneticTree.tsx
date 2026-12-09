'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import type { Experiment, HistoryEvent, FieldId, Language } from '@/content/schema'
import { historyEvents } from '@/content'
import { content } from '@/content'
import { dynamicExperiments as experiments } from '@/content/dynamic'
import { routes } from '@/lib/routes'
import Link from 'next/link'
import { ui } from '@/i18n/ui'
import { FloatingLeaves } from './FloatingLeaves'
import { TreeConsultation } from './TreeConsultation'
import { TreeActions, actionsConfig } from './TreeActions'
import { missionConfig } from './missionConfig'
import { InformationFlow } from './InformationFlow'
import { useTreeReconstruction } from './useTreeReconstruction'
import { TreeSoil } from './TreeSoil'
import { soilConfig, type SoilPhase } from './soilConfig'

import { historyLayout } from './historyLayout'

const line = (id: string, d: string, className = '') => <path key={id} id={id} d={d} className={className} />

export function TreeRoots({ language, onSelect }: { language: Language; onSelect: (event: HistoryEvent) => void }) {
  const paths = [
    ['root-west', 'M560 646 L530 710 L455 760 L420 830 L310 882 L270 960 L160 1030 L115 1120 L42 1180'],
    ['root-east', 'M640 646 L675 715 L750 768 L785 840 L890 900 L940 985 L1050 1050 L1100 1140 L1170 1200'],
    ['root-center-west', 'M580 650 L560 790 L505 870 L530 970 L455 1060 L480 1160 L420 1260 L445 1370 L360 1480'],
    ['root-center-east', 'M620 650 L645 790 L695 880 L660 980 L740 1070 L710 1170 L790 1280 L755 1390 L830 1510'],
    ['root-deep', 'M600 665 L600 810 L585 940 L610 1070 L585 1200 L605 1330 L580 1460 L600 1610'],
    ['root-west-01', 'M455 760 L350 735 L275 785 L170 770 L105 820'],
    ['root-west-02', 'M310 882 L230 875 L190 930 L85 950'],
    ['root-west-03', 'M160 1030 L205 1090 L165 1180 L65 1260'],
    ['root-west-04', 'M505 870 L395 925 L375 1015 L285 1080 L250 1190'],
    ['root-west-05', 'M455 1060 L370 1120 L390 1210 L305 1290 L275 1400'],
    ['root-west-06', 'M420 1260 L330 1250 L260 1320 L180 1330 L110 1410'],
    ['root-west-07', 'M445 1370 L510 1430 L485 1510 L405 1585'],
    ['root-east-01', 'M750 768 L835 735 L920 790 L1030 775 L1095 825'],
    ['root-east-02', 'M890 900 L990 885 L1030 945 L1135 960'],
    ['root-east-03', 'M1050 1050 L1000 1110 L1040 1190 L1140 1270'],
    ['root-east-04', 'M695 880 L805 940 L825 1020 L925 1090 L960 1190'],
    ['root-east-05', 'M740 1070 L840 1130 L820 1220 L900 1310 L925 1400'],
    ['root-east-06', 'M790 1280 L890 1260 L965 1335 L1030 1350 L1100 1430'],
    ['root-east-07', 'M755 1390 L690 1450 L715 1520 L800 1590'],
    ['root-2018-link', 'M420 1260 L500 1300 L605 1330'],
    ['root-deep-01', 'M585 1200 L520 1260 L515 1340 L550 1410'],
    ['root-deep-02', 'M605 1330 L665 1390 L660 1470 L620 1540'],
  ] as const
  const anchors = historyEvents.map((event, index) => ({ event, ...historyLayout[index] }))
  return <g id="tree-roots" className="tree-roots">
    {paths.map(([id, d]) => line(id, d, 'tree-path tree-path--root'))}
    {anchors.map(({ event, x, y }, index) => <g key={event.id} id={`anchor-${event.id}`} className="tree-history-anchor" data-content-id={event.id} style={{ '--history-mobile-x': `${(index % 2 === 0 ? 550 : 640) - x}px` } as CSSProperties} transform={`translate(${x} ${y})`}>
      <path className="history-mobile-connector" d={`M0 0 H${(index % 2 === 0 ? 550 : 640) - x}`} />
      <g className="history-access"><circle r="4" /><path d="M-9 0 H9 M0 -9 V9" />
        <foreignObject x={index % 2 === 0 ? -82 : -10} y="-26" width="92" height="52">
          <button type="button" tabIndex={-1} className="history-root-button" data-side={index % 2 === 0 ? 'left' : 'right'} aria-haspopup="dialog" aria-label={`${event.year}: ${event.copy[language].title}`} onClick={() => onSelect(event)}><span>{event.year}</span></button>
        </foreignObject>
      </g>
    </g>)}
  </g>
}

export { TreeSoil } from './TreeSoil'

export function TreeTrunk({ onMissionSelect, onConceptSelect, missionAvailable }: { onMissionSelect: () => void; onConceptSelect?: () => void; missionAvailable: boolean }) {
  return <g id="tree-trunk" className="tree-trunk">
    <path id="trunk-interior" d="M600 356 V548 M592 444 H608" className="tree-path tree-path--fine" />
    <g id="trunk-communication" data-content-id="communication">
      {line('flow-communication', 'M562 650 L562 565 L545 510 L550 440 L535 375 L550 310 L530 245 L550 190', 'tree-path tree-path--primary')}
      {line('trunk-communication-edge', 'M584 650 L584 562 L569 505 L575 438 L558 375 L575 310 L553 245', 'tree-path tree-path--fine')}
    </g>
    <g id="trunk-connection" data-content-id="connection">
      {line('flow-connection', 'M638 650 L638 565 L655 510 L650 440 L665 375 L650 310 L670 245 L650 190', 'tree-path tree-path--primary')}
      {line('trunk-connection-edge', 'M616 650 L616 562 L631 505 L625 438 L642 375 L625 310 L647 245', 'tree-path tree-path--fine')}
    </g>
    {line('trunk-interconnect-01', 'M562 565 L638 565 M545 510 L655 510 M550 440 L650 440 M535 375 L665 375 M550 310 L650 310 M530 245 L670 245', 'tree-path tree-path--bridge')}
    {line('flow-ground-link', 'M560 646 L562 650 L638 650 L640 646 M600 650 L600 665', 'tree-path tree-path--bridge')}
    {onConceptSelect && <foreignObject id="concept-access" x="480" y="350" width="190" height="54">
      <button id="concept-trigger" type="button" tabIndex={-1} className="mission-trigger concept-trigger" aria-haspopup="dialog" disabled={!missionAvailable} onClick={onConceptSelect}>
        <span className="mission-square" aria-hidden="true" /><span className="mission-label">CONCEPT</span>
      </button>
    </foreignObject>}
    <foreignObject id="mission-access" x={missionConfig.labelX - 50} y={missionConfig.labelY - 27} width="168" height="54">
      <button id="mission-trigger" type="button" tabIndex={-1} className="mission-trigger" aria-haspopup="dialog" disabled={!missionAvailable} onClick={onMissionSelect}>
        <span className="mission-square" aria-hidden="true" /><span className="mission-label">MISSION</span>
      </button>
    </foreignObject>
  </g>
}

const branches = [
  { id: 'art', label: 'treeArt', d: 'M550 310 L470 265 L390 260 L320 210 L220 205 L150 150 L65 145 M390 260 L350 185 L280 145 L220 75 M320 210 L285 290 L200 305 L130 265', twigs: 'M280 145 L285 85 L245 40', x: 120, y: 185 },
  { id: 'emc', label: 'treeEmc', d: 'M600 250 L600 170 L565 120 L570 55 M600 170 L635 110 L625 40 M635 110 L700 90 L740 35', twigs: 'M570 55 L540 20 M625 40 L650 8', x: 600, y: 132 },
  { id: 'technology', label: 'treeTechnology', d: 'M650 310 L730 265 L810 260 L880 210 L980 205 L1050 150 L1135 145 M810 260 L850 185 L920 145 L980 75 M880 210 L915 290 L1000 305 L1070 265', twigs: 'M920 145 L915 85 L955 40', x: 1080, y: 185 },
] as const

export function TreeBranches({ language, onSelect }: { language: Language; onSelect: (field: FieldId) => void }) {
  return <g id="tree-branches" className="tree-branches">{branches.map(branch => <g id={`branch-${branch.id}`} key={branch.id} data-content-id={branch.id}>
    {line(`flow-${branch.id}`, branch.d, 'tree-path tree-path--primary')}
    {branch.id === 'emc' && line('flow-emc-link', 'M600 250 L600 245', 'tree-path tree-path--bridge')}
    {branch.id === 'emc' && line('branch-emc-mobile-left', 'M565 120 L500 90 L460 35', 'tree-path tree-path--primary tree-path--mobile-only')}
    {line(`branch-${branch.id}-secondary`, branch.twigs, 'tree-path tree-path--secondary')}
    <g className="tree-label tree-label--branch tree-label--wide"><foreignObject x={branch.x - 60} y={branch.y - 36} width="120" height="64"><button type="button" tabIndex={-1} className="tree-branch-button" aria-haspopup="dialog" onClick={() => onSelect(branch.id)}><span>{ui[language][branch.label]}</span></button></foreignObject></g>
    <g className="tree-label tree-label--branch tree-label--narrow"><foreignObject x={(branch.id === 'art' ? 505 : branch.id === 'technology' ? 695 : 600) - 44} y={(branch.id === 'emc' ? 90 : 230) - 36} width="88" height="64"><button type="button" tabIndex={-1} className="tree-branch-button" aria-haspopup="dialog" onClick={() => onSelect(branch.id)}><span>{ui[language][branch.label]}</span></button></foreignObject></g>
  </g>)}</g>
}

const leaves = [
  [88, 330, -25], [175, 85, 30], [275, 385, 15], [344, 110, -35], [420, 42, 20], [480, 345, -12],
  [690, 45, 28], [775, 315, -20], [850, 100, 15], [945, 395, -30], [1050, 60, 25], [1130, 335, -15],
  [205, 435, 30], [400, 490, -20], [805, 485, 20], [1010, 455, -25], [510, 150, 15], [690, 155, -15],
] as const

function LeafFragment() {
  return <><path d="M-8 0 L0 -10 L8 0 L0 10 Z M0 -10 V10" /><circle cx="0" cy="0" r="1.5" /></>
}

export function TreeLeaves() {
  return <g id="tree-leaves" className="tree-leaves" aria-hidden="true">
    <g id="tree-static-leaves">{leaves.map(([x, y, angle], index) => index % 2 === 0 ? <g key={index} id={`leaf-${String(index + 1).padStart(2, '0')}`} className="tree-leaf" transform={`translate(${x} ${y}) rotate(${angle})`}><LeafFragment /></g> : null)}</g>
  </g>
}

export function CyberneticTree({ language, onExperimentSelect }: { language: Language; onExperimentSelect?: (experiment: Experiment) => void }) {
  const [historyEvent, setHistoryEvent] = useState<HistoryEvent | null>(null)
  const [historyAnt, setHistoryAnt] = useState<{ x: number; y: number } | null>(null)
  const [paused, setPaused] = useState(false)
  const [inactive, setInactive] = useState(false)
  useEffect(() => {
    const update = () => setInactive(document.hidden)
    document.addEventListener('visibilitychange', update)
    update()
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  const [selected, setSelected] = useState<{ experiment?: Experiment; previewId?: string } | null>(null)
  const [activeField, setActiveField] = useState<FieldId | 'concept' | null>(null)
  const [keyboardTarget, setKeyboardTarget] = useState<string | null>(null)
  useEffect(() => {
    if (!keyboardTarget) return
    const target = document.getElementById(keyboardTarget)
    target?.classList.add('tree-keyboard-target')
    return () => target?.classList.remove('tree-keyboard-target')
  }, [keyboardTarget])
  const [missionPhase, setMissionPhase] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle')
  const [actionsPhase, setActionsPhase] = useState<'idle' | 'watering' | 'open'>('idle')
  useEffect(() => {
    if (actionsPhase !== 'watering') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setActionsPhase('open'), reduced ? 0 : actionsConfig.durationMs)
    return () => window.clearTimeout(timer)
  }, [actionsPhase])
  const [soilPhase, setSoilPhase] = useState<SoilPhase>('idle')
  useEffect(() => {
    if (soilPhase === 'open') document.querySelector('.soil-subjects')?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    if (soilPhase !== 'opening' && soilPhase !== 'closing') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = soilPhase === 'opening' ? soilConfig.dispersionMs : soilConfig.recompositionMs + missionConfig.terminalFadeMs
    const timer = window.setTimeout(() => setSoilPhase(soilPhase === 'opening' ? 'open' : 'idle'), reduced ? 0 : duration)
    return () => window.clearTimeout(timer)
  }, [soilPhase])
  useEffect(() => {
    if (missionPhase !== 'opening' && missionPhase !== 'closing') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delay = reduced ? 0 : missionPhase === 'opening' ? missionConfig.openingMs : missionConfig.closingMs + missionConfig.terminalFadeMs
    const next = missionPhase === 'opening' ? 'open' : 'idle'
    const timer = window.setTimeout(() => setMissionPhase(next), delay)
    return () => window.clearTimeout(timer)
  }, [missionPhase])
  const motionPaused = paused || historyEvent !== null || activeField !== null || selected !== null || missionPhase !== 'idle' || actionsPhase !== 'idle'
  const reconstruction = useTreeReconstruction(paused)
  const [consultationReady, setConsultationReady] = useState(true)
  useEffect(() => {
    if (!historyEvent || consultationReady) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => { setHistoryAnt(null); setConsultationReady(true) }, reduced ? 0 : 4400)
    return () => window.clearTimeout(timer)
  }, [historyEvent, consultationReady])
  const selectExperiment = (experiment: Experiment | undefined, id: string) => {
    setSelected(experiment ? { experiment } : { previewId: id })
    if (experiment) onExperimentSelect?.(experiment)
  }
  const missionStyle = {
    '--mission-square-size': `${missionConfig.squareSize}px`,
    '--mission-float-x': `${missionConfig.labelFloatX}px`,
    '--mission-float-y': `${missionConfig.labelFloatY}px`,
    '--mission-float-duration': `${missionConfig.labelFloatSeconds}s`,
    '--mission-open-angle': `${missionConfig.openingAngle}deg`,
    '--mission-open-duration': `${missionConfig.openingMs}ms`,
    '--mission-close-duration': `${missionConfig.closingMs}ms`,
    '--mission-terminal-fade': `${missionConfig.terminalFadeMs}ms`,
    '--mission-backdrop-blur': `${missionConfig.backdropBlurPx}px`,
  } as CSSProperties
  return <div ref={reconstruction.root} className="cybernetic-tree" style={missionStyle} data-mission-phase={missionPhase} data-motion-paused={motionPaused} data-motion-inactive={inactive} onClickCapture={event => {
    const target = event.target as Element
    if (target.closest('.tree-consultation, .tree-motion-toggle, .tree-leaf-pagination')) return
    if (historyAnt) { event.stopPropagation(); return }
    if (target.closest('#tree-soil, [data-tree-target="soil-trigger"]')) return
    if (target.closest('[disabled], [aria-disabled="true"]')) return
    if (target.closest('svg') || target.closest('.tree-semantic-navigation button')) {
      const historyId = target.closest('.tree-history-anchor')?.getAttribute('data-content-id')
        ?? target.closest('[data-tree-target^="anchor-"]')?.getAttribute('data-tree-target')?.slice('anchor-'.length)
      if (historyId && missionPhase === 'idle' && actionsPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing') {
        const selectedEvent = historyEvents.find(item => item.id === historyId)
        if (selectedEvent) {
          event.stopPropagation()
          const anchor = document.getElementById(`anchor-${historyId}`)
          const svg = reconstruction.root.current?.querySelector('svg')
          const bounds = anchor?.querySelector('button')?.getBoundingClientRect()
          const matrix = svg?.getScreenCTM()
          const fallback = historyLayout[historyEvents.indexOf(selectedEvent)]
          const point = bounds && matrix ? new DOMPoint(bounds.right, bounds.top + bounds.height / 2).matrixTransform(matrix.inverse()) : { x: fallback.x + 82, y: fallback.y }
          setHistoryAnt({ x: point.x + 40, y: point.y })
          setConsultationReady(false)
          setHistoryEvent(selectedEvent)
          return
        }
      }
      if (historyId) { event.stopPropagation(); return }
      if (target.closest('button, [role="button"]')) setConsultationReady(false)
      const editorial = target.closest('[data-content-id]')?.getAttribute('data-content-id')
        || target.closest('[data-tree-target]')?.getAttribute('data-tree-target')?.replace(/^branch-/, '')
      const completed = () => setConsultationReady(true)
      if (editorial === 'art' || editorial === 'emc' || editorial === 'technology') reconstruction.reconnectBranches(editorial, completed)
      else reconstruction.toggle(completed)
    }
  }}>
    <p id="tree-description" className="sr-only">{language === 'fr' ? 'Arbre cybernétique : les racines représentent l’histoire du système ; le sol, les matières d’exploration ; le tronc, la mission ; les branches, les vecteurs d’exploration ; les feuilles, les expérimentations ; les impulsions, la circulation de l’information. Les contenus sont accessibles dans la navigation ci-dessous.' : 'Cybernetic tree: the roots represent the system’s history; the soil, exploration subjects; the trunk, the mission; the branches, exploration directions; the leaves, experiments; and the impulses, the flow of information. The content is available in the navigation below.'}</p>
    <nav className="tree-semantic-navigation" aria-label={language === 'fr' ? 'Contenus de l’arbre cybernétique' : 'Cybernetic tree content'} onFocusCapture={event => setKeyboardTarget((event.target as HTMLElement).dataset.treeTarget ?? null)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setKeyboardTarget(null) }}>
      <ul>
        <li><Link href={routes.content('history', language)}>{language === 'fr' ? 'Racines : histoire' : 'Roots: history'}</Link><ol>{historyEvents.map(event => <li key={event.id}><button type="button" data-tree-target={`anchor-${event.id}`} aria-controls={`anchor-${event.id}`} aria-haspopup="dialog" onClick={() => setHistoryEvent(event)}>{event.year} : {event.copy[language].title}</button></li>)}</ol></li>
        <li><button type="button" data-tree-target="soil-trigger" aria-controls="soil-trigger" aria-expanded={soilPhase === 'open'} onClick={() => { if (missionPhase === 'idle' && soilPhase === 'idle' && actionsPhase === 'idle') setSoilPhase('opening') }}>{language === 'fr' ? 'Sol : matières d’exploration' : 'Soil: exploration subjects'}</button></li>
        <li><button type="button" data-tree-target="concept-access" aria-controls="concept-access" aria-haspopup="dialog" onClick={() => setActiveField('concept')}>{language === 'fr' ? 'Tronc : concept' : 'Trunk: concept'}</button></li>
        <li><button type="button" data-tree-target="mission-access" aria-controls="mission-access" aria-haspopup="dialog" onClick={() => setMissionPhase('opening')}>{language === 'fr' ? 'Tronc : mission' : 'Trunk: mission'}</button></li>
        <li><button type="button" data-tree-target="actions-trigger" aria-controls="actions-trigger" aria-haspopup="dialog" onClick={() => setActionsPhase('watering')}>{language === 'fr' ? 'Actions' : 'Actions'}</button></li>
        <li>{language === 'fr' ? 'Branches : vecteurs d’exploration' : 'Branches: exploration directions'}<ul>{(['art', 'emc', 'technology'] as const).map(id => { const item = content.find(entry => entry.id === id)!; return <li key={id}><button type="button" data-tree-target={`branch-${id}`} aria-controls={`branch-${id}`} aria-haspopup="dialog" onClick={() => setActiveField(id)}>{item.copy[language].title}</button></li> })}</ul></li>
        <li>{language === 'fr' ? 'Feuilles : expérimentations' : 'Leaves: experiments'}<ul>{experiments.length ? experiments.map(item => <li key={item.id}><button type="button" data-tree-target={`experiment-leaf-${item.id}`} aria-haspopup="dialog" onClick={() => selectExperiment(item, `experiment-leaf-${item.id}`)}>{item.copy[language].title}</button></li>) : Array.from({ length: 4 }, (_, index) => <li key={index}><button type="button" data-tree-target={`preview-leaf-${index + 1}`} aria-haspopup="dialog" onClick={() => selectExperiment(undefined, `preview-leaf-${index + 1}`)}>{language === 'fr' ? `Feuille ${index + 1} : expérimentation à documenter` : `Leaf ${index + 1}: experiment to be documented`}</button></li>)}</ul></li>
      </ul>
    </nav>
    <button className="tree-motion-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}><span className="tree-motion-label-desktop">{language === 'fr' ? (paused ? 'Reprendre le mouvement' : 'Suspendre le mouvement') : (paused ? 'Resume motion' : 'Pause motion')}</span><span className="tree-motion-label-mobile">{language === 'fr' ? (paused ? "Reprendre l'animation" : "Suspendre l'animation") : (paused ? 'Resume animation' : 'Pause animation')}</span></button>
    <svg viewBox="0 0 1200 1640" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <TreeRoots language={language} onSelect={event => { if (missionPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing' && actionsPhase === 'idle') setHistoryEvent(event) }} />
      <TreeTrunk onMissionSelect={() => setMissionPhase('opening')} onConceptSelect={() => setActiveField('concept')} missionAvailable={missionPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing' && actionsPhase === 'idle'} />
      <TreeBranches language={language} onSelect={field => { if (missionPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing' && actionsPhase === 'idle') setActiveField(field) }} />
      <TreeLeaves />
      <TreeActions watering={actionsPhase === 'watering'} available={missionPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing' && actionsPhase === 'idle'} onSelect={() => setActionsPhase('watering')} />
      <TreeSoil language={language} phase={soilPhase} available={missionPhase === 'idle' && soilPhase === 'idle' && actionsPhase === 'idle'} onSelect={() => setSoilPhase('opening')} onClose={() => setSoilPhase('closing')} />
      <InformationFlow paused={motionPaused || inactive} />
      <FloatingLeaves language={language} paused={motionPaused} onSelect={(experiment, id) => { if (missionPhase === 'idle' && soilPhase !== 'opening' && soilPhase !== 'closing' && actionsPhase === 'idle') selectExperiment(experiment, id) }} />
      {historyAnt && <g transform={`translate(${historyAnt.x} ${historyAnt.y})`} pointerEvents="none" aria-hidden="true">
        <g className="history-date-ant" fill="var(--foreground)" stroke="var(--foreground)" strokeWidth="2">
          <g transform="scale(.5)">
          <g className="history-date-ant-legs" fill="none">
            <path d="M-7 -8H-24V-28M7 0H24V22M-7 12H-21V35" />
            <path className="history-date-ant-alternate" d="M7 -8H24V-28M-7 0H-24V22M7 12H21V35" />
          </g>
          <path fill="none" d="M-6 -30V-45H-18M6 -30V-45H18" />
          <rect x="-11" y="-31" width="22" height="18" />
          <path d="M0 -13V-8M0 16V23" />
          <rect x="-7" y="-8" width="14" height="24" />
          <rect x="-13" y="23" width="26" height="31" />
          <path d="M-13 34H13M-13 43H13" />
          <path d="M-6 -25V-22M6 -25V-22" />
          </g>
        </g>
      </g>}
    </svg>
    {consultationReady && <>
    {actionsPhase === 'open' && <TreeConsultation field="actions" language={language} onClose={() => setActionsPhase('idle')} />}
    {historyEvent && <TreeConsultation event={historyEvent} language={language} onClose={() => setHistoryEvent(null)} />}
    {activeField && <TreeConsultation field={activeField} language={language} onClose={() => setActiveField(null)} />}
    {selected && <TreeConsultation {...selected} language={language} onClose={() => setSelected(null)} />}
    {(missionPhase === 'open' || missionPhase === 'closing') && <TreeConsultation field="mission" language={language} closing={missionPhase === 'closing'} onClose={() => setMissionPhase('closing')} />}
    </>}
  </div>
}
