type Point = { x: number; y: number }
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
const growthSpeed = 2.5

/** New root-like extensions, attached to the inverted branches' original tips. */
export function createDownwardBranchGrowth(svg: SVGSVGElement) {
  const layer = document.createElementNS('http://www.w3.org/2000/svg', 'g')
  layer.id = 'contact-growing-roots'
  layer.setAttribute('aria-hidden', 'true')
  layer.style.pointerEvents = 'none'
  let shoots: { element: SVGPathElement; points: Point[]; delay: number }[] = []
  let frame = 0
  let elapsed = 0
  let last = 0
  let visible = true
  let started = false
  let nextGraphUpdate = 0
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    if (document.hidden || !visible || reduced.matches || document.documentElement.dataset.motion === 'off') { last = now; return }
    elapsed += Math.min((now - (last || now)) / 1000, .06) * growthSpeed
    last = now
    for (const shoot of shoots) {
      const progress = 1 - Math.exp(-Math.max(0, elapsed - shoot.delay) / 26)
      const parts = progress * (shoot.points.length - 1)
      const whole = Math.floor(parts)
      const visiblePoints = shoot.points.slice(0, whole + 1)
      if (whole < shoot.points.length - 1) {
        const a = shoot.points[whole], b = shoot.points[whole + 1]
        visiblePoints.push({ x: a.x + (b.x - a.x) * (parts - whole), y: a.y + (b.y - a.y) * (parts - whole) })
      }
      shoot.element.setAttribute('d', visiblePoints.map((p, index) => `${index ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' '))
    }
    if (elapsed >= nextGraphUpdate) {
      svg.dispatchEvent(new Event('tree-geometry-settled'))
      nextGraphUpdate = elapsed + 3
    }
  }
  const addShoot = (points: Point[], delay: number) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    element.id = `branch-contact-root-${shoots.length}`
    element.setAttribute('class', 'tree-path tree-path--root')
    element.setAttribute('d', `M${points[0].x} ${points[0].y}`)
    layer.appendChild(element)
    shoots.push({ element, points, delay })
  }
  return {
    start() {
      if (started) return
      started = true
      const crown = svg.querySelector('#tree-branches')
      if (!crown) return
      const tips = Array.from(crown.querySelectorAll<SVGPathElement>('.tree-path--primary, .tree-path--secondary')).flatMap(path => {
        const points = [...(path.getAttribute('d') || '').matchAll(/([ML])\s*(-?[\d.]+)\s+(-?[\d.]+)/g)]
        return points.filter((_, index) => index === points.length - 1 || points[index + 1][1] === 'M').map(point => ({ x: +point[2], y: +point[3] }))
      }).slice(0, 18)
      crown.appendChild(layer)
      tips.forEach((tip, index) => {
        const side = tip.x < 600 ? -1 : 1
        const points = [tip]
        for (let joint = 1; joint <= 6; joint++) points.push({
          x: clamp(tip.x + side * joint * (8 + index % 4 * 3) + (joint % 2 ? 18 : -12), 20, 1180),
          y: tip.y + joint * (42 + index % 5 * 5),
        })
        addShoot(points, index * .7)
        if (index % 3 === 0) {
          const fork = points[3]
          addShoot([fork, { x: clamp(fork.x - side * 40, 20, 1180), y: fork.y + 38 }, { x: clamp(fork.x - side * 28, 20, 1180), y: fork.y + 96 }, { x: clamp(fork.x - side * 72, 20, 1180), y: fork.y + 155 }], 24 + index)
        }
      })
      if (svg.parentElement) observer.observe(svg.parentElement)
      frame = requestAnimationFrame(tick)
    },
    destroy() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      layer.remove()
      shoots = []
    },
  }
}
