import type { Language } from '@/content/schema'
export const ui = {
  fr: { static: 'STATIQUE', dynamic: 'DYNAMIQUE', white: 'BLANC', black: 'NOIR', back: 'Retour', pending: 'Contenu à venir', selectMode: 'Choisir un mode de navigation', contactPending: 'Le formulaire de contact sera disponible après configuration.' },
  en: { static: 'STATIC', dynamic: 'DYNAMIC', white: 'WHITE', black: 'BLACK', back: 'Back', pending: 'Content forthcoming', selectMode: 'Choose a navigation mode', contactPending: 'The contact form will be available after configuration.' },
} satisfies Record<Language, Record<string, string>>
