import type { ContentEntry, Experiment, HistoryEvent } from './schema'

export const content: ContentEntry[] = [
  { id: 'history', copy: { fr: { title: 'Histoire' }, en: { title: 'History' } } },
  { id: 'mission', copy: { fr: { title: 'Mission' }, en: { title: 'Mission' } } },
  { id: 'communication', copy: { fr: { title: 'Communication' }, en: { title: 'Communication' } } },
  { id: 'connection', copy: { fr: { title: 'Connexion' }, en: { title: 'Connection' } } },
  { id: 'fields', copy: { fr: { title: 'Champs' }, en: { title: 'Fields' } } },
  { id: 'art', copy: { fr: { title: 'Art' }, en: { title: 'Art' } } },
  { id: 'emc', copy: { fr: { title: 'EMC' }, en: { title: 'ASC' } } },
  { id: 'technology', copy: { fr: { title: 'Technologie' }, en: { title: 'Technology' } } },
  { id: 'subjects', copy: { fr: { title: "Matières d'exploration", body: 'Identité · Relations · Langage · Accessibilité · Spiritualité · Inclusivité' }, en: { title: 'Subjects of exploration', body: 'Identity · Relationships · Language · Accessibility · Spirituality · Inclusivity' } } },
  { id: 'experiments', copy: { fr: { title: 'Expérimentations' }, en: { title: 'Experiments' } } },
  { id: 'experiments-active', copy: { fr: { title: 'En cours / à venir' }, en: { title: 'Ongoing / upcoming' } } },
  { id: 'experiments-completed', copy: { fr: { title: 'Terminées' }, en: { title: 'Completed' } } },
  { id: 'contact', copy: { fr: { title: 'Contact' }, en: { title: 'Contact' } } },
]

const chronology: [string, number][] = [['history-2026-b',2026],['history-2026-a',2026],['history-2024-b',2024],['history-2024-a',2024],['history-2021',2021],['history-2020',2020],['history-1997-b',1997],['history-1997-a',1997],['history-1964',1964]]
export const historyEvents: HistoryEvent[] = chronology.map(([id, year], order) => ({ id, year, order, copy: { fr: { title: id === 'history-2026-b' ? 'Création de SYSTEM SELF' : `${year}` }, en: { title: id === 'history-2026-b' ? 'Creation of SYSTEM SELF' : `${year}` } } }))

// Add records here when editorial experiment details are supplied.
export const experiments: Experiment[] = []
