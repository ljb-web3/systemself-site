import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
const require = createRequire(import.meta.url)
const ts = require('typescript')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const source = await readFile(new URL('../src/components/MediaFigure.tsx', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText
const exports = {}
new Function('require', 'exports', compiled)(require, exports)
const copy = { fr: 'Titre', en: 'Title' }
const description = { fr: 'Description française', en: 'English description' }
const media = {
  id: 'example', kind: 'video', src: '/example.mp4', title: copy, description, language: 'fr', duration: 85,
  tracks: [
    { src: '/fr.vtt', language: 'fr', label: 'Français', kind: 'captions' },
    { src: '/en.vtt', language: 'en', label: 'English', kind: 'captions' },
  ],
  transcript: { fr: { cues: [{ at: 1, speaker: 'Laure', text: 'Bonjour', sound: 'Porte' }] }, en: { cues: [{ at: 1, speaker: 'Laure', text: 'Hello', sound: 'Door' }] } },
  visualDescription: { fr: ['Un carré apparaît.'], en: ['A square appears.'] },
  audioDescription: [{ src: '/described.mp4', language: 'fr', label: 'Version française', kind: 'video' }],
}
const fr = renderToStaticMarkup(React.createElement(exports.MediaFigure, { media, language: 'fr' }))
const en = renderToStaticMarkup(React.createElement(exports.MediaFigure, { media, language: 'en' }))
assert.match(fr, /<video[^>]*controls/)
assert.equal((fr.match(/<track/g) ?? []).length, 2)
assert.equal((fr.match(/ default=""/g) ?? []).length, 1)
assert.match(fr, /Transcription/)
assert.match(fr, /Intervenant : Laure/)
assert.match(fr, /Son : Porte/)
assert.match(fr, /Description visuelle/)
assert.match(fr, /described\.mp4/)
assert.match(en, /English description/)
assert.match(en, /Sound : Door/)
const audio = renderToStaticMarkup(React.createElement(exports.MediaFigure, { media: { ...media, kind: 'audio' }, language: 'en' }))
assert.match(audio, /<audio[^>]*controls/)
assert.doesNotMatch(audio, /<track/)
console.log('PASS video and audio alternatives in both languages')
