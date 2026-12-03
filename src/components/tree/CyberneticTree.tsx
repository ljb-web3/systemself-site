'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Experiment, FieldId, Language } from '@/content/schema'
import { historyEvents } from '@/content'
import { ui } from '@/i18n/ui'
import { FloatingLeaves } from './FloatingLeaves'
import { TreeConsultation } from './TreeConsultation'
import { missionConfig } from './missionConfig'
import { InformationFlow } from './InformationFlow'
import { TreeSoil } from './TreeSoil'
import { soilConfig, type SoilPhase } from './soilConfig'

const line = (id: string, d: string, className = '') => <path key={id} id={id} d={d} className={className} />

export function TreeRoots() {
  const paths = [
    ['root-west', 'M560 646 L530 710 L455 760 L420 830 L310 882 L270 960 L160 1030 L115 1120 L42 1180'],
    ['root-east', 'M640 646 L675 715 L750 768 L785 840 L890 900 L940 985 L1050 1050 L1100 1140 L1170 1200'],
    ['root-center-west', 'M580 650 L560 790 L505 870 L530 970 L455 1060 L480 1160 L420 1260 L445 1370 L360 1480'],
    ['root-center-east', 'M620 650 L645 790 L695 880 L660 980 L740 1070 L710 1170 L790 1280 L755 1390 L830 1510'],
    ['root-deep', 'M600 665 L600 810 L585 940 L610 1070 L585 1200 L605 1330 L580 1460 L600 1580'],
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
    ['root-deep-01', 'M585 1200 L520 1260 L515 1340 L550 1410'],
    ['root-deep-02', 'M605 1330 L665 1390 L660 1470 L620 1540'],
  ] as const
  // Anchors retain the editorial IDs; dates and interactions arrive in the history phase.
  const anchorPositions = [[455, 760], [505, 870], [530, 970], [455, 1060], [480, 1160], [420, 1260], [445, 1370], [790, 1446], [600, 1580]] as const
  const anchors = [...historyEvents].reverse().map((event, index) => ({ ...event, x: anchorPositions[index][0], y: anchorPositions[index][1] }))
  return <g id="tree-roots" className="tree-roots" aria-label="Roots">
    {paths.map(([id, d]) => line(id, d, 'tree-path tree-path--root'))}
    {anchors.map(event => <g key={event.id} id={`anchor-${event.id}`} className="tree-history-anchor" data-content-id={event.id} transform={`translate(${event.x} ${event.y})`}><circle r="4" /><path d="M-9 0 H9 M0 -9 V9" /></g>)}
  </g>
}

export { TreeSoil } from './TreeSoil'

export function TreeTrunk({ onMissionSelect, missionAvailable }: { onMissionSelect: () => void; missionAvailable: boolean }) {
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
    <foreignObject id="mission-access" x={missionConfig.labelX - 50} y={missionConfig.labelY - 27} width="168" height="54">
      <button id="mission-trigger" type="button" className="mission-trigger" aria-haspopup="dialog" disabled={!missionAvailable} onClick={onMissionSelect}>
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
    <g className="tree-label tree-label--branch tree-label--wide"><foreignObject x={branch.x - 60} y={branch.y - 36} width="120" height="64"><button type="button" className="tree-branch-button" aria-haspopup="dialog" onClick={() => onSelect(branch.id)}><span>{ui[language][branch.label]}</span></button></foreignObject></g>
    <g className="tree-label tree-label--branch tree-label--narrow"><foreignObject x={(branch.id === 'art' ? 505 : branch.id === 'technology' ? 695 : 600) - 44} y={(branch.id === 'emc' ? 90 : 230) - 36} width="88" height="64"><button type="button" className="tree-branch-button" aria-haspopup="dialog" onClick={() => onSelect(branch.id)}><span>{ui[language][branch.label]}</span></button></foreignObject></g>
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
  return <g id="tree-leaves" className="tree-leaves" aria-label="Leaves">
    <g id="tree-static-leaves">{leaves.map(([x, y, angle], index) => index % 2 === 0 ? <g key={index} id={`leaf-${String(index + 1).padStart(2, '0')}`} className="tree-leaf" transform={`translate(${x} ${y}) rotate(${angle})`}><LeafFragment /></g> : null)}</g>
  </g>
}

export function CyberneticTree({ language, onExperimentSelect }: { language: Language; onExperimentSelect?: (experiment: Experiment) => void }) {
  const [paused, setPaused] = useState(false)
  const [inactive, setInactive] = useState(false)
  useEffect(() => {
    const update = () => setInactive(document.hidden)
    document.addEventListener('visibilitychange', update)
    update()
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  const [selected, setSelected] = useState<{ experiment?: Experiment; previewId?: string } | null>(null)
  const [activeField, setActiveField] = useState<FieldId | null>(null)
  const [missionPhase, setMissionPhase] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle')
  const [soilPhase, setSoilPhase] = useState<SoilPhase>('idle')
  const soilVisited = useRef(false)
  useEffect(() => {
    if (soilPhase === 'idle' && soilVisited.current) document.getElementById('soil-trigger')?.focus({ preventScroll: true })
    if (soilPhase !== 'opening' && soilPhase !== 'closing') return
    soilVisited.current = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = soilPhase === 'opening' ? soilConfig.dispersionMs : soilConfig.recompositionMs + missionConfig.terminalFadeMs
    const timer = window.setTimeout(() => setSoilPhase(soilPhase === 'opening' ? 'open' : 'idle'), reduced ? 0 : duration)
    return () => window.clearTimeout(timer)
  }, [soilPhase])
  const missionVisited = useRef(false)
  useEffect(() => {
    if (missionPhase === 'idle' && missionVisited.current) document.getElementById('mission-trigger')?.focus({ preventScroll: true })
    if (missionPhase === 'opening') missionVisited.current = true
  }, [missionPhase])
  useEffect(() => {
    if (missionPhase !== 'opening' && missionPhase !== 'closing') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delay = reduced ? 0 : missionPhase === 'opening' ? missionConfig.openingMs : missionConfig.closingMs + missionConfig.terminalFadeMs
    const next = missionPhase === 'opening' ? 'open' : 'idle'
    const timer = window.setTimeout(() => setMissionPhase(next), delay)
    return () => window.clearTimeout(timer)
  }, [missionPhase])
  const motionPaused = paused || activeField !== null || selected !== null || missionPhase !== 'idle' || soilPhase !== 'idle'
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
  return <div className="cybernetic-tree" style={missionStyle} data-mission-phase={missionPhase} data-motion-paused={motionPaused} data-motion-inactive={inactive}>
    <button className="tree-motion-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{language === 'fr' ? (paused ? 'Reprendre le mouvement' : 'Suspendre le mouvement') : (paused ? 'Resume motion' : 'Pause motion')}</button>
    <svg viewBox="0 0 1200 1600" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg" role="group" aria-label={language === 'fr' ? 'Arbre cybernétique et expérimentations' : 'Cybernetic tree and experiments'}>
      <TreeRoots />
      <TreeTrunk onMissionSelect={() => setMissionPhase('opening')} missionAvailable={missionPhase === 'idle' && soilPhase === 'idle'} />
      <TreeBranches language={language} onSelect={field => { if (missionPhase === 'idle' && soilPhase === 'idle') setActiveField(field) }} />
      <TreeLeaves />
      <TreeSoil language={language} phase={soilPhase} available={missionPhase === 'idle' && soilPhase === 'idle'} onSelect={() => setSoilPhase('opening')} />
      <InformationFlow paused={motionPaused || inactive} />
      <FloatingLeaves language={language} paused={motionPaused} onSelect={(experiment, id) => { if (missionPhase === 'idle' && soilPhase === 'idle') selectExperiment(experiment, id) }} />
    </svg>
    {activeField && <TreeConsultation field={activeField} language={language} onClose={() => setActiveField(null)} />}
    {selected && <TreeConsultation {...selected} language={language} onClose={() => setSelected(null)} />}
    {(missionPhase === 'open' || missionPhase === 'closing') && <TreeConsultation field="mission" language={language} closing={missionPhase === 'closing'} onClose={() => setMissionPhase('closing')} />}
    {(soilPhase === 'open' || soilPhase === 'closing') && <TreeConsultation field="subjects" language={language} closing={soilPhase === 'closing'} onClose={() => setSoilPhase('closing')} />}
  </div>
}
