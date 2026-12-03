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
  copy: Localized<{ title?: string; paragraphs?: string[] }>
}

export type ExperimentStatus = 'active' | 'completed'
export type ExperimentMedia = {
  id: string
  kind: 'image' | 'video'
  src: string
  alt?: Localized<string>
  caption?: Localized<string>
  poster?: string
}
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
