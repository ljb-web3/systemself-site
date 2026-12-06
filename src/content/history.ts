import type { HistoryEvent } from './schema'

const entries: [string, number, string, string][] = [
  ['2026-system-self-creation', 2026, 'Création de SYSTEM SELF', 'Creation of SYSTEM SELF'],
  ['2026-hypnotik-closure', 2026, 'Fermeture de la société HYPNOTIK COACHING', 'Closure of HYPNOTIK COACHING'],
  ['2024-hypnotik-creation', 2024, 'Création de la société HYPNOTIK COACHING', 'Creation of HYPNOTIK COACHING'],
  ['2024-subsystem-01-stroke', 2024, 'AVC du sous-système 01', 'Stroke of subsystem 01'],
  ['2021-subsystem-02-psilocybin', 2021, 'Première prise de psilocybine du sous-système 02', 'First psilocybin experience of subsystem 02'],
  ['2020-subsystem-02-hypnotherapy', 2020, "Début de l'activité d'hypnothérapeute du sous-système 02", "Beginning of subsystem 02's practice as a hypnotherapist"],
  ['2018-subsystem-02-ritual-possession', 2018, 'Première expérience de possession rituelle du sous-système 02', 'First ritual possession experience of subsystem 02'],
  ['1997-subsystem-02-birth', 1997, 'Naissance du sous-système 02 (Laure Johanna Bellevue)', 'Birth of subsystem 02 (Laure Johanna Bellevue)'],
  ['1997-system-cancer-diagnosis', 1997, 'Diagnostic de cancer du système', 'Cancer diagnosis of the system'],
  ['1964-subsystem-01-birth', 1964, "Naissance d'une partie du sous-système 01 (Magalie Bellevue)", 'Birth of a part of subsystem 01 (Magalie Bellevue)'],
]

export const historyEvents: HistoryEvent[] = entries.map(([id, year, fr, en], order) => ({
  id, year, order,
  copy: { fr: { title: fr, paragraphs: [] }, en: { title: en, paragraphs: [] } },
  media: [],
})).sort((a, b) => a.order - b.order)
