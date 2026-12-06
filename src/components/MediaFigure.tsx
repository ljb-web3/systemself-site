import { useId } from 'react'
import type { ExperimentMedia, Language } from '@/content/schema'

const labels = {
  fr: { transcript: 'Transcription', visual: 'Description visuelle', audioDescription: 'Audiodescription', duration: 'Durée', language: 'Langue', speaker: 'Intervenant', sound: 'Son', describedVersion: 'Ouvrir la version audiodécrite' },
  en: { transcript: 'Transcript', visual: 'Visual description', audioDescription: 'Audio description', duration: 'Duration', language: 'Language', speaker: 'Speaker', sound: 'Sound', describedVersion: 'Open the audio described version' },
} as const

function durationLabel(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

export function MediaFigure({ media, language }: { media: ExperimentMedia; language: Language }) {
  const id = useId()
  const t = labels[language]
  if (media.kind === 'image') return <figure className="media-figure">
    <img src={media.src} alt={media.alt[language]} />
    {media.caption && <figcaption>{media.caption[language]}</figcaption>}
  </figure>

  const transcript = media.transcript[language]
  const visual = media.visualDescription[language]
  const described = media.audioDescription?.filter(item => item.language === language) ?? []
  const defaultTrack = media.tracks?.findIndex(track => track.language === language && track.kind === 'captions') ?? -1
  const fallbackTrack = defaultTrack >= 0 ? defaultTrack : media.tracks?.findIndex(track => track.language === language) ?? -1
  return <figure className="media-figure" aria-labelledby={`${id}-title`}>
    {media.kind === 'video' ? <video controls preload="metadata" poster={media.poster} aria-describedby={`${id}-description`}>
      <source src={media.src} />
      {media.tracks?.map((track, index) => <track key={`${track.language}-${track.kind}-${track.src}`} kind={track.kind} src={track.src} srcLang={track.language} label={track.label} default={index === fallbackTrack} />)}
      <p>{media.description[language]}</p>
    </video> : <audio controls preload="metadata" aria-describedby={`${id}-description`} src={media.src}>{media.description[language]}</audio>}
    <figcaption>
      <h2 id={`${id}-title`}>{media.title[language]}</h2>
      <p id={`${id}-description`}>{media.description[language]}</p>
      <p className="media-meta">{t.duration} : {durationLabel(media.duration)} · {t.language} : <span lang={media.language}>{media.language === 'fr' ? 'français' : 'English'}</span>{media.caption ? ` · ${media.caption[language]}` : ''}</p>
    </figcaption>
    {transcript && <details className="media-text-alternative"><summary>{transcript.title ?? t.transcript}</summary>
      <ol>{transcript.cues.map((cue, index) => <li key={index}>
        {cue.at !== undefined && <time dateTime={`PT${cue.at}S`}>{durationLabel(cue.at)}</time>}
        {cue.speaker && <strong>{t.speaker} : {cue.speaker}. </strong>}
        {cue.sound && <span>[{t.sound} : {cue.sound}] </span>}
        {cue.text}
      </li>)}</ol>
    </details>}
    {visual?.length ? <details className="media-text-alternative"><summary>{t.visual}</summary>{visual.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</details> : null}
    {described.length > 0 && <div className="media-audio-description"><h3>{t.audioDescription}</h3>{described.map(item => item.kind === 'audio' ? <audio key={item.src} controls preload="metadata" aria-label={item.label} src={item.src} /> : <a key={item.src} href={item.src}>{t.describedVersion} : {item.label}</a>)}</div>}
  </figure>
}
