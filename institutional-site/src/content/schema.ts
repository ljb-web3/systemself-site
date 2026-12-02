export type Language = 'fr' | 'en'
export type Localized<T> = Record<Language, T>
export type ContentId = 'history' | 'mission' | 'communication' | 'connection' | 'fields' | 'art' | 'emc' | 'technology' | 'subjects' | 'experiments' | 'experiments-active' | 'experiments-completed' | 'contact'
export type ContentEntry = { id: ContentId; copy: Localized<{ title: string; body?: string }> }
export type HistoryEvent = { id: string; year: number; order: number; copy: Localized<{ title: string; body?: string }> }
export type ExperimentStatus = 'active' | 'completed'
export type Experiment = { id: string; status: ExperimentStatus; copy: Localized<{ title: string; summary?: string; body?: string }> }
