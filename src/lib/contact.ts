export const statusValues = ['artist-researcher', 'organisation', 'other'] as const
export type ContactStatus = typeof statusValues[number]
export const wishValues = ['collaboration', 'membership', 'partnership', 'experiment', 'questions'] as const
export type ContactWish = typeof wishValues[number]

export const wishesByStatus: Record<ContactStatus, readonly ContactWish[]> = {
  'artist-researcher': ['collaboration', 'membership', 'questions'],
  organisation: ['collaboration', 'partnership', 'questions'],
  other: ['experiment', 'membership', 'questions'],
}

export function validWishes(status: ContactStatus, wishes: unknown): wishes is ContactWish[] {
  return Array.isArray(wishes) && wishes.length > 0 && wishes.length <= wishesByStatus[status].length &&
    new Set(wishes).size === wishes.length && wishes.every(wish => wishesByStatus[status].includes(wish))
}
