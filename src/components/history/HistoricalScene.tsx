import { animationConfig as c, ease, clamp, type HistoricalScene as Scene } from './animationConfig'
import { Entity, EntityBoundary, InternalPoint, Oscillation, Particle } from './primitives'

// Matrix cells are filled from the centre out, doubling at each generation.
const cells = Array.from({ length: 81 }, (_, i) => ({ x: i % 9 - 4, y: Math.floor(i / 9) - 4 }))
  .sort((a, b) => Math.max(Math.abs(a.x), Math.abs(a.y)) - Math.max(Math.abs(b.x), Math.abs(b.y)))

export function HistoricalScene({ scene, progress: t }: { scene: Scene; progress: number }) {
  const p = ease(t)
  switch (scene) {
    case 'constitution': return <><InternalPoint opacity={ease(t * 6)} /><EntityBoundary reveal={ease((t - .12) / .88)} opacity={t > .12 ? 1 : 0} /></>
    case 'multiplication': return <><EntityBoundary />{cells.map(({ x, y }, i) => {
      const generation = Math.floor(Math.log2(i + 1))
      const growth = i === 0 ? 1 : ease((t - generation * .12) / .14)
      return <Entity key={i} x={x * c.matrixSpacing} y={y * c.matrixSpacing}><InternalPoint radius={c.matrixPoint * growth} opacity={growth} /></Entity>
    })}</>
    case 'birth': {
      const separation = ease((t - .4) / .6)
      return <><Entity x={-60 * separation}><EntityBoundary /></Entity><Entity x={132 * separation}><EntityBoundary radius={c.childRadius * ease(t / .4)} opacity={ease(t * 8)} /></Entity></>
    }
    case 'transformation': return <><EntityBoundary deformation={ease((t - .35) / .65)} />{[0, 1, 2].map(i => {
      const wave = clamp((t - i * .17) / .5)
      return <Entity key={i}><EntityBoundary radius={c.pointRadius + (c.radius - c.pointRadius) * wave} deformation={p * wave} opacity={wave > 0 && wave < 1 ? .55 * (1 - wave) : 0} /></Entity>
    })}<InternalPoint radius={3 + p * 3} /></>
    case 'oscillation': {
      const response = ease((t - .42) / .58)
      return <><Entity x={-c.pairOffset}><EntityBoundary radius={c.pairRadius} /><InternalPoint radius={3 + Math.sin(t * 24) * 1.2} /></Entity>
        {Array.from({ length: 5 }, (_, i) => {
          const travel = t * 2.2 - i * .22
          return <Oscillation key={i} x={-84 + clamp(travel) * 168} size={c.fragmentWidth} opacity={travel > 0 && travel < 1 ? Math.sin(travel * Math.PI) * .8 : 0} />
        })}<Entity x={c.pairOffset}><EntityBoundary radius={c.pairRadius * (1 - response * .16)} height={c.pairRadius * 2 * (1 + response * .2)} /><InternalPoint radius={3 + response * Math.sin(t * 24) * 1.2} /></Entity></>
    }
    case 'dispersion': {
      // A single closed square during the hold. Exact adjoining segments replace
      // it at the start of fragmentation, so there is no initial gap or flicker.
      if (t <= c.dispersionHold) return <EntityBoundary />
      const n = c.dispersionSegmentsPerSide
      const length = c.radius * 2 / n
      const phase = (t - c.dispersionHold) / (1 - c.dispersionHold)
      return <>{Array.from({ length: n * 4 }, (_, i) => {
        const side = Math.floor(i / n), cell = i % n
        const along = -c.radius + (cell + .5) * length
        const horizontal = side % 2 === 0
        const scatter = ease((phase - (cell % 4) * .04) / .84)
        const outward = scatter * (34 + ((i * 13) % 97))
        const drift = scatter * (((i * 37) % 139) - 69)
        const x = horizontal ? along + drift : (side === 1 ? 1 : -1) * (c.radius + outward)
        const y = horizontal ? (side === 0 ? -1 : 1) * (c.radius + outward) : along + drift
        const extent = length * (1 - scatter * (.35 + (i % 3) * .15))
        return <Particle key={i} x={x} y={y} width={horizontal ? extent : c.strokeWidth} height={horizontal ? c.strokeWidth : extent} opacity={1 - scatter * .25} />
      })}</>
    }
    case 'interruption': {
      const time = Math.min(t, .56)
      const x = time < .24 ? -112 + ease(time / .24) * 168 : time < .42 ? 56 : 56 - (time - .42) / .24 * 144
      const y = time < .24 ? -40 : time < .42 ? -40 + ease((time - .24) / .18) * 80 : 40
      return <Entity x={x} y={y}><EntityBoundary radius={53} /><InternalPoint /></Entity>
    }
    case 'creation':
    case 'closure': {
      const value = scene === 'creation' ? p : 1 - p
      return <><EntityBoundary /><InternalPoint radius={c.pointRadius * value} opacity={value} /></>
    }
    case 'network': {
      const converge = ease(t / .55)
      const offset = c.systemInitialOffset + (c.systemFinalOffset - c.systemInitialOffset) * converge
      const enclosure = ease((t - .55) / .45)
      return <>
        <Entity x={-offset}><EntityBoundary radius={c.systemSquareRadius} /></Entity>
        <Entity x={offset}><EntityBoundary radius={c.systemSquareRadius} /></Entity>
        {enclosure > 0 && <EntityBoundary radius={c.systemContainerRadius} height={c.systemContainerHeight} reveal={enclosure} />}
      </>
    }
  }
}
