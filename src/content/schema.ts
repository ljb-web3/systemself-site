export type Language = 'fr' | 'en'
export type Localized<T> = Record<Language, T>

export type ContentId = 'introduction' | 'history' | 'mission' | 'actions' | 'communication' | 'connection' | 'fields' | 'concept' | 'art' | 'emc' | 'technology' | 'subjects' | 'experiments' | 'experiments-active' | 'experiments-completed' | 'contact'
export type FieldId = 'art' | 'emc' | 'technology'

export type EditorialCopy = {
  title: string
  navigationLabel?: string
  lead?: string
  paragraphs?: string[]
}
export type ContentEntry = {
  id: ContentId
  section: 'history' | 'mission' | 'fields' | 'experiments' | 'contact'
  copy: Localized<EditorialCopy>
}

export type HistoryEvent = {
  id: string
  year: number
  /** Ascending display order; events in the same year remain distinct. */
  order: number
  copy: Localized<{ title: string; paragraphs: string[] }>
  media: ExperimentMedia[]
}

export type ExperimentStatus = 'active' | 'completed'
export type TimedTranscriptCue = {
  /** Timestamp in seconds from the beginning of the recording. */
  at?: number
  speaker?: string
  text: string
  /** Meaningful non-speech sound, e.g. a door closing. */
  sound?: string
}
export type MediaTranscript = { title?: string; cues: TimedTranscriptCue[] }
export type MediaTextTrack = {
  src: string
  language: Language
  label: string
  /** WebVTT subtitles contain dialogue; captions also identify speakers and meaningful sounds. */
  kind: 'subtitles' | 'captions'
}
export type MediaAudioDescription = {
  /** Separate described recording or an alternate described video. */
  src: string
  language: Language
  label: string
  kind: 'audio' | 'video'
}
type MediaBase = {
  id: string
  src: string
  title?: Localized<string>
  description?: Localized<string>
  /** Spoken language, when relevant. */
  language?: Language
  /** Duration in seconds. */
  duration?: number
  caption?: Localized<string>
}
export type ExperimentMedia = MediaBase & ({
  kind: 'image'
  alt: Localized<string>
} | {
  kind: 'video' | 'audio'
  title: Localized<string>
  description: Localized<string>
  language: Language
  duration: number
  category?: 'experiment' | 'interview' | 'performance' | 'archive'
  tracks?: MediaTextTrack[]
  transcript: Localized<MediaTranscript>
  visualDescription: Localized<string[]>
  audioDescription?: MediaAudioDescription[]
  poster?: string
})
export type Experiment = {
  id: string
  status: ExperimentStatus
  fields: FieldId[]
  copy: Localized<{
    title: string
    period?: string
    summary?: string
    presentation?: string[]
    protocol?: string[]
    results?: string[]
  }>
  media?: ExperimentMedia[]
  links?: { id: string; href: string; label: Localized<string> }[]
}

export type ExperimentChronologyEntry = {
  id: string
  date: string | null
  copy: Localized<{ title: string; paragraphs?: string[] }>
}
