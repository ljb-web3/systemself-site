import { soilConfig } from './soilConfig'

// Settled just above the inverted crown's highest branch junction (y ≈ 1147).
export const invertedSoilY = 1080
const displacement = invertedSoilY - soilConfig.y
const clamp = (n: number) => Math.max(0, Math.min(1, n))

export function createPowderSoil(svg: SVGSVGElement) {
  const grains = Array.from(svg.querySelectorAll<SVGGElement>('.soil-grain')).map((element, index) => ({
    element,
    original: element.getAttribute('transform'),
    delay: ((index * 37) % 101) / 101 * .26,
    drift: (((index * 53) % 97) / 96 - .5) * 84,
  }))
  const access = Array.from(svg.querySelectorAll<SVGElement>('#soil-trigger, .soil-subjects-object')).map(element => ({ element, original: element.getAttribute('transform'), originalY: element.getAttribute('y') }))
  const restore = (element: SVGElement, original: string | null) => {
    if (original === null) element.removeAttribute('transform')
    else element.setAttribute('transform', original)
  }
  return {
    paint(position: number) {
      for (const grain of grains) {
        if (position === 0) { restore(grain.element, grain.original); continue }
        const fall = clamp((position - grain.delay) / (1 - grain.delay))
        const x = fall === 0 || fall === 1 ? 0 : Math.sin(Math.PI * fall) * grain.drift
        const y = displacement * fall * fall
        grain.element.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) ${grain.original || ''}`)
      }
      for (const item of access) {
        // The panel has its own CSS transform for opening, so move its SVG y
        // coordinate rather than overriding that presentation animation.
        if (item.originalY !== null) {
          item.element.setAttribute('y', position === 0 ? item.originalY : String(Number(item.originalY) + displacement * position * position))
          continue
        }
        if (position === 0) restore(item.element, item.original)
        else item.element.setAttribute('transform', `translate(0 ${(displacement * position * position).toFixed(2)}) ${item.original || ''}`)
      }
      const soil = svg.querySelector('#tree-soil')
      soil?.setAttribute('data-powder-falling', String(position > 0 && position < 1))
      soil?.setAttribute('data-soil-y', String(soilConfig.y + displacement * position * position))
    },
    destroy() {
      grains.forEach(grain => restore(grain.element, grain.original))
      access.forEach(item => {
        restore(item.element, item.original)
        if (item.originalY !== null) item.element.setAttribute('y', item.originalY)
      })
      svg.querySelector('#tree-soil')?.removeAttribute('data-powder-falling')
      svg.querySelector('#tree-soil')?.removeAttribute('data-soil-y')
    },
  }
}
