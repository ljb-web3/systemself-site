'use client'

import { useEffect, useRef, useState } from 'react'

const blocks = [[5,341,150,11],[10,295,140,46],[18,252,124,43],[27,210,106,42],[36,170,88,40],[46,132,68,38],[54,96,52,36],[62,62,36,34],[70,34,20,28],[77,13,6,21]]

export function DynamicBabelTower({ language }: { language: 'fr' | 'en' }) {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [count, setCount] = useState(0)
  const [replay, setReplay] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 })
    if (container.current) observer.observe(container.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(min-width:701px)')
    let timer: ReturnType<typeof setInterval> | undefined
    const start = () => {
      clearInterval(timer)
      if (media.matches && !replay) { setCount(blocks.length); return }
      if (!visible) return
      let step = 0
      setCount(0)
      timer = setInterval(() => {
        if (document.hidden) return
        step = (step + 1) % (blocks.length + 7)
        setCount(Math.min(step, blocks.length))
      }, desktop.matches ? 1000 : 500)
    }
    start()
    media.addEventListener('change', start)
    desktop.addEventListener('change', start)
    return () => { clearInterval(timer); media.removeEventListener('change', start); desktop.removeEventListener('change', start) }
  }, [visible, replay])
  return <div ref={container} className="dynamic-babel-tower">
    <svg className="static-illustration static-illustration--babel" viewBox="5 13 150 339" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="miter" aria-hidden="true">
      {blocks.slice(0, count).map(([x,y,width,height], index) => <g className="babel-block" key={`${replay}-${index}`}>
        <rect x={x} y={y} width={width} height={height} />
        {index > 0 && index < 9 && <>
          <path d={`M${x} ${y+height*.75}L${x+width} ${y+height*.2}`} />
          {Array.from({ length: Math.max(1,Math.floor(width/24)) }, (_, i) => {
            const wx = x + 5 + i*24
            const wy = y + height*.6 - i*height*.08
            return <path key={i} d={`M${wx} ${wy}v-9l3-3 3 3v9Z`} />
          })}
        </>}
      </g>)}
    </svg>
    <button className="babel-replay" type="button" onClick={() => setReplay(value => value+1)}>{language === 'fr' ? "Rejouer l'animation" : 'Replay animation'}</button>
  </div>
}
