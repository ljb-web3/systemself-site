'use client'

import { useEffect, useState } from 'react'

export function TypedText({ text, mutedPrefix = '' }: { text: string; mutedPrefix?: string }) {
  const [length, setLength] = useState(0)
  useEffect(() => {
    setLength(0)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval> | undefined
    const start = () => {
      clearInterval(timer)
      if (media.matches) { setLength(text.length); return }
      timer = setInterval(() => setLength(value => {
        if (value >= text.length) { clearInterval(timer); return value }
        return value + 1
      }), 65)
    }
    start()
    media.addEventListener('change', start)
    return () => { clearInterval(timer); media.removeEventListener('change', start) }
  }, [text])
  return <span className="typed-title" aria-label={text}><span aria-hidden="true">{mutedPrefix ? <><span className="typed-title-muted">{text.slice(0, Math.min(length, mutedPrefix.length))}</span>{text.slice(mutedPrefix.length, Math.max(length, mutedPrefix.length))}</> : text.slice(0, length)}<span className="typed-title-cursor">_</span></span></span>
}
