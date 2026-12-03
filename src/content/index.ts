import type { ContentEntry, Experiment, ExperimentChronologyEntry, HistoryEvent, Localized } from './schema'

export const content: ContentEntry[] = [
  { id: 'introduction', section: 'history', copy: {
    fr: { title: 'PRÉSENTATIONS', navigationLabel: 'Introduction', lead: 'SYSTEM SELF et l’histoire du système dont il est issu.' },
    en: { title: 'PRESENTATIONS', navigationLabel: 'Introduction', lead: 'SYSTEM SELF and the history of the system from which it emerged.' },
  } },
  { id: 'history', section: 'history', copy: {
    fr: { title: 'HISTOIRE DU SYSTÈME', navigationLabel: 'Histoire', lead: "L’histoire du système humain ayant permis l’émergence de SYSTEM SELF." },
    en: { title: 'HISTORY OF THE SYSTEM', navigationLabel: 'History', lead: 'The history of the human system from which SYSTEM SELF emerged.' },
  } },
  { id: 'mission', section: 'mission', copy: {
    fr: { title: 'MIEUX COMMUNIQUER, CONNECTER', navigationLabel: 'Mission', lead: 'Communication et connexion.', paragraphs: ['Deux axes distincts et complémentaires structurent la mission de SYSTEM SELF.'] },
    en: { title: 'COMMUNICATE AND CONNECT BETTER', navigationLabel: 'Mission', lead: 'Communication and connection.', paragraphs: ['Two distinct and complementary axes shape the mission of SYSTEM SELF.'] },
  } },
  { id: 'actions', section: 'mission', copy: {
    fr: { title: 'LA RELATION COMME ACTION', navigationLabel: 'Actions' },
    en: { title: 'RELATIONSHIP AS ACTION', navigationLabel: 'Actions' },
  } },
  { id: 'communication', section: 'mission', copy: {
    fr: { title: 'Communication', lead: 'Explorer d’autres formes de transmission.' },
    en: { title: 'Communication', lead: 'Exploring other forms of transmission.' },
  } },
  { id: 'connection', section: 'mission', copy: {
    fr: { title: 'Connexion', lead: 'Explorer la relation humaine.', paragraphs: ['Dans l’expérience actuelle, deux « SELF » entrent en relation sans se voir, s’entendre ni se parler.'] },
    en: { title: 'Connection', lead: 'Exploring human relationships.', paragraphs: ['In the current experience, two “SELF” participants connect without seeing, hearing or speaking to each other.'] },
  } },
  { id: 'fields', section: 'fields', copy: {
    fr: { title: 'LES TERRITOIRES EXPLORATOIRES', navigationLabel: 'Approches', lead: 'Art, états modifiés de conscience et technologie.', paragraphs: ['Ces approches peuvent se croiser au sein d’une même expérimentation.'] },
    en: { title: 'EXPLORATORY TERRITORIES', navigationLabel: 'Approaches', lead: 'Art, altered states of consciousness and technology.', paragraphs: ['These approaches may intersect within the same experiment.'] },
  } },
  { id: 'concept', section: 'fields', copy: {
    fr: { title: 'D’INDIVIDUS À RELATIONS', navigationLabel: 'Concept' },
    en: { title: 'FROM INDIVIDUALS TO RELATIONSHIPS', navigationLabel: 'Concept' },
  } },
  { id: 'art', section: 'fields', copy: { fr: { title: 'Art' }, en: { title: 'Art' } } },
  { id: 'emc', section: 'fields', copy: { fr: { title: 'EMC', lead: 'États modifiés de conscience.' }, en: { title: 'ASC', lead: 'Altered states of consciousness.' } } },
  { id: 'technology', section: 'fields', copy: { fr: { title: 'HCI' }, en: { title: 'HCI' } } },
  { id: 'subjects', section: 'mission', copy: { fr: { title: 'Matières d’exploration', lead: 'La matière dans laquelle SYSTEM SELF est enraciné.' }, en: { title: 'Exploration matters', lead: 'The subjects in which SYSTEM SELF is rooted.' } } },
  { id: 'experiments', section: 'experiments', copy: { fr: { title: 'Expérimentations' }, en: { title: 'Experiments' } } },
  { id: 'experiments-active', section: 'experiments', copy: { fr: { title: 'En cours / à venir' }, en: { title: 'Ongoing / upcoming' } } },
  { id: 'experiments-completed', section: 'experiments', copy: { fr: { title: 'Terminées' }, en: { title: 'Completed' } } },
  { id: 'contact', section: 'contact', copy: { fr: { title: 'Contact' }, en: { title: 'Contact' } } },
]

export const explorationSubjects: { id: string; label: Localized<string>; paragraphs?: Localized<string[]> }[] = [
  { id: 'identity', label: { fr: 'Identité', en: 'Identity' } },
  { id: 'relationships', label: { fr: 'Relations', en: 'Relationships' } },
  { id: 'language', label: { fr: 'Langage', en: 'Language' } },
  { id: 'accessibility', label: { fr: 'Accessibilité', en: 'Accessibility' } },
  { id: 'spirituality', label: { fr: 'Spiritualité', en: 'Spirituality' } },
  { id: 'inclusivity', label: { fr: 'Inclusivité', en: 'Inclusivity' } },
]

export const actionSections = [
  { id: 'types', heading: { fr: 'FAIRE SYSTÈME', en: 'FORMING A SYSTEM' }, items: ['communication', 'connection'] },
  { id: 'fields', heading: { fr: 'DANS LE PRIVÉ ET DEVANT UN PUBLIC', en: 'IN PRIVATE AND BEFORE AN AUDIENCE' }, items: ['art', 'emc', 'technology'] },
] as const

export const approachIds = ['art', 'emc', 'technology'] as const

const chronology: [string, number][] = [
  ['history-1964', 1964],
  ['history-1997-a', 1997],
  ['history-1997-b', 1997],
  ['history-2020', 2020],
  ['history-2021', 2021],
  ['history-2024-a', 2024],
  ['history-2024-b', 2024],
  ['history-2026-a', 2026],
  ['history-2026-b', 2026],
]

export const historyEvents: HistoryEvent[] = chronology.map(([id, year], order) => ({
  id, year, order,
  copy: {
    fr: id === 'history-2026-b' ? { title: 'Création de SYSTEM SELF' } : {},
    en: id === 'history-2026-b' ? { title: 'Creation of SYSTEM SELF' } : {},
  },
}))

// Records are added only when verified editorial material is supplied.
export const experiments: Experiment[] = []

export const experimentChronology: ExperimentChronologyEntry[] = [
  { id: 'experiment-date-01', date: null, copy: { fr: { title: 'Expérimentation à documenter' }, en: { title: 'Experiment to be documented' } } },
  { id: 'experiment-date-02', date: null, copy: { fr: { title: 'Expérimentation à documenter' }, en: { title: 'Experiment to be documented' } } },
]
