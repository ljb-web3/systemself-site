'use client'

import { useEffect, useId, useRef, useState } from 'react'

// Monochrome vector drawings inherit the site's light/dark palette.
export function StaticIllustration({ kind, dynamic = false }: { kind: 'brain' | 'frame' | 'vr' | 'babel' | 'human'; dynamic?: boolean }) {
  const drawing = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!dynamic || kind !== 'babel' || !drawing.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: .05 })
    // Observe the unclipped container: a fully clipped SVG has no intersection.
    observer.observe(drawing.current.parentElement ?? drawing.current)
    return () => observer.disconnect()
  }, [dynamic, kind])
  return <svg ref={drawing} data-dynamic={dynamic || undefined} data-visible={visible || undefined} className={`static-illustration static-illustration--${kind}`} viewBox={kind === 'babel' ? '5 13 150 339' : kind === 'human' ? '0 0 240 800' : '0 0 240 220'} preserveAspectRatio={kind === 'babel' || kind === 'human' ? 'none' : 'xMidYMid meet'} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="miter" aria-hidden="true" focusable="false">
    {kind === 'human' && <>
      {/* Only straight segments: faceted skull, torso, hands, legs and feet. */}
      <path vectorEffect="non-scaling-stroke" d="M96 0H144L156 18V72L141 94V116L183 132L199 153L212 276L229 373L228 411L216 430H204L199 415L205 380L185 294L164 208L158 291L171 359L160 496L157 637L162 758L185 778V800H132L122 776L119 651L115 511L111 451L107 511L103 651L100 776L91 800H38V778L63 758L68 637L65 496L54 359L67 291L62 208L41 294L21 380L27 415L22 430H10L1 411L0 373L17 276L30 153L46 132L99 116V94L84 72V18Z" />
      <path vectorEffect="non-scaling-stroke" d="M96 0 104 18H136L144 0M84 36H104L112 47H128L136 36H156M112 47 108 66H132L128 47M103 78H137M99 94 120 103 141 94M99 116 120 139 141 116M46 132 83 165 120 150 157 165 183 132M83 165 72 218 91 267H149L168 218 157 165M120 150V267M91 267 83 305 120 328 157 305 149 267M54 359 92 374 111 451 133 374 171 359M83 305 54 359M157 305 171 359M65 496 87 512 107 511M115 511 137 512 160 496M68 637 85 654 103 651M119 651 138 654 157 637M63 758 80 771 100 776M122 776 143 771 162 758M30 153 48 170 62 208M183 153 164 208M17 276 29 288 41 294M185 294 199 288 212 276M1 411 10 399 21 380M205 380 216 399 228 411M10 399V430M216 399V430" />
    </>}
    {kind === 'human' && dynamic && <>
      <g className="human-bird" fill="var(--background)" strokeLinejoin="miter">
        <path vectorEffect="non-scaling-stroke" d="M148 116 156 96 178 88 189 69 202 70 211 81 225 85 211 91 206 110 190 123 161 124 148 116 135 110Z M156 96 182 104 190 123M178 88 182 104 206 110M173 124v8m10-8v10" />
        <path vectorEffect="non-scaling-stroke" d="M199 79h3v3h-3Z" />
      </g>
      <g className="human-phone" fill="var(--background)">
        <path vectorEffect="non-scaling-stroke" d="M-7 365H22V425H-7ZM-3 372H18V413H-3ZM4 418H11" />
      </g>
      <g className="human-information" stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path className="human-information-signal" pathLength="1000" vectorEffect="non-scaling-stroke" d="M120 150V267H91L83 305L54 359L65 496L68 637L63 758L38 778V800H91L100 776L103 651L107 511L111 451" />
        <path className="human-information-signal" pathLength="1000" vectorEffect="non-scaling-stroke" d="M132 800L122 776L119 651L115 511L111 451L133 374L171 359L157 305L149 267L168 218L157 165L183 132L141 116V94L156 72V18L144 0H96L84 18V72L99 94V116L120 139L141 116" />
        <path className="human-information-signal" pathLength="1000" vectorEffect="non-scaling-stroke" d="M10 430V399L21 380L41 294L62 208L48 170L30 153L46 132L83 165L120 150L157 165L183 132L199 153L212 276L199 288L185 294L205 380L216 399V430" />
      </g>
    </>}
    {kind === 'brain' && <>
      <path d="M118 36 96 24 72 35 50 34 31 57 34 79 20 101 32 125 29 147 51 164 68 164 84 186 106 180 120 163 134 180 156 186 172 164 189 164 211 147 208 125 220 101 206 79 209 57 190 34 168 35 144 24 122 36Z" />
      <path d="M120 39v124M96 24 87 56 50 34M87 56 62 78 34 79M62 78 79 104 48 118 20 101M79 104 104 83 118 99M87 56 108 61 118 46M48 118 59 143 29 147M59 143 85 134 79 104M85 134 105 151 106 180M68 164 85 134M104 83 108 61M144 24 153 56 190 34M153 56 178 78 206 79M178 78 161 104 192 118 220 101M161 104 136 83 122 99M153 56 132 61 122 46M192 118 181 143 211 147M181 143 155 134 161 104M155 134 135 151 134 180M172 164 155 134M136 83 132 61M105 151 120 163 135 151" />
      <path d="M108 184v15h24v-15M48 118 32 125M192 118 208 125" />
    </>}
    {kind === 'frame' && <>
      <path d="M60 38H180V182H60ZM69 47H171V173H69ZM75 53H165V167H75Z" />
      <path d="M85 37c-18-8-27-13-20-24 8-11 20 2 12 7-6 4-10-6-4-8M155 37c18-8 27-13 20-24-8-11-20 2-12 7 6 4 10-6 4-8M93 29c1-16 17-17 27-27 10 10 26 11 27 27M102 32l18-15 18 15M120 17v21" />
      <path d="M60 48c-17-21-35-16-29-2 5 11 16 1 8-4M180 48c17-21 35-16 29-2-5 11-16 1-8-4M59 65c-24-11-37 4-24 16 10 9 20-5 10-9M181 65c24-11 37 4 24 16-10 9-20-5-10-9M52 84c-19 11-14 22-25 26 11 4 6 15 25 26M188 84c19 11 14 22 25 26-11 4-6 15-25 26M51 96l-8 14 8 14M189 96l8 14-8 14" />
      <path d="M60 172c-17 21-35 16-29 2 5-11 16-1 8 4M180 172c17 21 35 16 29 2-5-11-16-1-8 4M59 155c-24 11-37-4-24-16 10-9 20 5 10 9M181 155c24 11 37-4 24-16-10-9-20 5-10 9M85 183c-18 8-27 13-20 24 8 11 20-2 12-7-6-4-10 6-4 8M155 183c18 8 27 13 20 24-8 11-20-2-12-7 6-4 10 6 4 8M93 191c1 16 17 17 27 27 10-10 26-11 27-27M102 188l18 15 18-15M120 203v-21" />
    </>}
    {kind === 'vr' && <>
      <path d="M44 86 31 65 51 40 170 25 201 46 209 86M53 82 44 66 59 50 166 37 187 53 194 82M86 46 89 77M151 36 157 74" />
      <path d="M27 89 170 70 211 90 207 147 174 172 130 170 117 151 97 154 84 178 39 166 23 144ZM27 89 57 108 53 164M57 108 211 90M170 70 171 95M53 164 84 178M174 172 177 105M39 166 53 164M70 121 164 110 162 150 136 153 123 135 101 138 88 159 68 153Z" />
      <path d="M23 104 13 108 12 135 23 144M210 105 223 104 225 130 208 140M181 117l14-2M181 124l14-2" />
    </>}
    {kind === 'babel' && (dynamic ? <BabelAssembly /> : <BabelDrawing />)}
  </svg>
}

function BabelAssembly() {
  const prefix = useId().replace(/:/g, '')
  const levels = [[341,354],[295,341],[252,295],[210,252],[170,210],[132,170],[96,132],[62,96],[34,62],[12,34]]
  return <>{levels.map(([top,bottom], index) => <g key={top}>
    <defs><clipPath id={`${prefix}-${index}`}><rect x="3" y={top} width="154" height={bottom-top} /></clipPath></defs>
    <g className="babel-piece" style={{ animationDelay: `${index * .42}s` }}>
      <g clipPath={`url(#${prefix}-${index})`}><BabelDrawing /></g>
    </g>
  </g>)}</>
}

function BabelDrawing() {
  return <>
      <path d="M5 347h150M10 341v-46h140v46ZM18 295v-43h124v43ZM27 252v-42h106v42ZM36 210v-40h88v40ZM46 170v-38h68v38ZM54 132V96h52v36ZM62 96V62h36v34ZM70 62V34h20v28ZM77 34V13h6v21" />
      <path d="M10 326 150 304M18 281 142 261M27 237 133 219M36 197 124 180M46 158 114 142M54 120 106 106M62 85 98 72M70 52 90 42" />
      {[[26,309],[51,305],[77,301],[103,297],[129,293],[33,265],[59,261],[85,257],[111,253],[41,223],[65,219],[89,215],[113,211],[51,182],[75,178],[99,174],[61,144],[85,140],[68,108],[85,104],[74,74]].map(([x,y], i) => <path key={i} d={`M${x} ${y+12}v-9l3-3 3 3v9Z`} />)}
      <path d="M75 341v-15l6-6 6 6v15M5 352h150" />
    </>
}
