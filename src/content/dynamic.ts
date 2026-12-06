import { staticHistory } from './static-history'
import { staticExperiments } from './static'
import type { Experiment } from './schema'

// Root IDs stay stable so the existing animations and tree positions are preserved.
const rootDates: Record<string, string> = {
  '1964-subsystem-01-birth': '1964-04',
  '1997-system-cancer-diagnosis': '1997-05',
  '1997-subsystem-02-birth': '1997-11',
  '2018-subsystem-02-ritual-possession': '2018-03',
  '2020-subsystem-02-hypnotherapy': '2020-05',
  '2021-subsystem-02-psilocybin': '2021-08',
  '2024-subsystem-01-stroke': '2024-01',
  '2024-hypnotik-creation': '2024-05',
  '2026-hypnotik-closure': '2026-01',
  '2026-system-self-creation': '2026-12',
}
export const dynamicHistoryEntry = (id: string) => staticHistory.find(event => event.date === rootDates[id])

export const dynamicExperiments: Experiment[] = [...staticExperiments].reverse().map(item => ({
  id: item.id, status: 'active', fields: [],
  copy: {
    fr: { title: `EXPÉRIMENTATION ${item.id} — ${item.name}`, period: String(item.year), presentation: item.copy.fr.paragraphs },
    en: { title: `EXPERIMENT ${item.id} — ${item.name}`, period: String(item.year), presentation: item.copy.en.paragraphs },
  },
}))
