import type { ExperimentMedia, Language, Localized } from './schema'

export type ArticleBlock =
  | { kind: 'heading'; level: 2 | 3; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'quote'; text: string; attribution?: string }

export type BlogArticle = {
  /** Stable internal identity; the public URL uses slug. */
  id: string
  slug: string
  status: 'draft' | 'published'
  /** ISO 8601 date, for example 2026-12-04. */
  publicationDate: string
  updatedDate?: string
  titleFR: string
  titleEN: string
  contentFR: ArticleBlock[]
  contentEN: ArticleBlock[]
  summary?: Localized<string>
  author?: string
  media?: ExperimentMedia[]
  references?: { id: string; text: Localized<string>; href?: string }[]
  links?: { id: string; label: Localized<string>; href: string }[]
}

/** Drafts never appear publicly. */
export const blogArticles: BlogArticle[] = [
  {
    id: 'communication-connection',
    slug: 'communication-et-connexion',
    status: 'published',
    publicationDate: '2026-12-04',
    titleFR: 'Communication et connexion',
    titleEN: 'Communication and connection',
    summary: {
      fr: 'Deux axes complémentaires structurent la mission de SYSTEM SELF.',
      en: 'Two complementary directions shape the mission of SYSTEM SELF.',
    },
    contentFR: [
      { kind: 'paragraph', text: 'SYSTEM SELF distingue la communication de la connexion. La première interroge la manière dont une information circule entre des systèmes. La seconde porte sur la relation humaine qui se forme au cours de cette circulation.' },
      { kind: 'heading', level: 2, text: 'Explorer la transmission' },
      { kind: 'paragraph', text: 'Une transmission peut prendre différentes formes. Observer ce qui est émis, reçu et transformé permet de décrire la relation sans la réduire à un simple échange de mots.' },
      { kind: 'heading', level: 2, text: 'Explorer la relation' },
      { kind: 'paragraph', text: 'La connexion invite à porter attention à la présence de l’autre, aux conditions d’une rencontre et aux traces que celle-ci laisse dans un système.' },
    ],
    contentEN: [
      { kind: 'paragraph', text: 'SYSTEM SELF distinguishes communication from connection. The first examines how information moves between systems. The second concerns the human relationship that forms during that movement.' },
      { kind: 'heading', level: 2, text: 'Exploring transmission' },
      { kind: 'paragraph', text: 'Transmission can take different forms. Observing what is sent, received and transformed helps describe a relationship without reducing it to an exchange of words.' },
      { kind: 'heading', level: 2, text: 'Exploring relationships' },
      { kind: 'paragraph', text: 'Connection invites attention to another person’s presence, the conditions of an encounter and the traces it leaves within a system.' },
    ],
  },
  {
    id: 'exploratory-territories',
    slug: 'territoires-exploratoires',
    status: 'published',
    publicationDate: '2026-12-04',
    titleFR: 'Les territoires exploratoires',
    titleEN: 'Exploratory territories',
    summary: {
      fr: 'L’art, les états modifiés de conscience et la technologie constituent trois vecteurs d’exploration.',
      en: 'Art, altered states of consciousness and technology offer three directions for exploration.',
    },
    contentFR: [
      { kind: 'paragraph', text: 'L’arbre cybernétique de SYSTEM SELF présente trois branches principales : l’art, les états modifiés de conscience et la technologie. Chacune ouvre une manière différente d’examiner les relations et la transmission.' },
      { kind: 'heading', level: 2, text: 'Des approches qui se croisent' },
      { kind: 'paragraph', text: 'Ces territoires ne sont pas des catégories exclusives. Une même expérimentation peut associer plusieurs approches et faire apparaître de nouvelles questions à leur rencontre.' },
      { kind: 'paragraph', text: 'Les feuilles de l’arbre représentent les expérimentations. Elles donnent une forme visible à ce qui reste ouvert, évolutif et susceptible d’être documenté.' },
    ],
    contentEN: [
      { kind: 'paragraph', text: 'The cybernetic tree of SYSTEM SELF presents three main branches: art, altered states of consciousness and technology. Each offers a different way to examine relationships and transmission.' },
      { kind: 'heading', level: 2, text: 'Approaches that intersect' },
      { kind: 'paragraph', text: 'These territories are not exclusive categories. A single experiment can combine several approaches and reveal new questions where they meet.' },
      { kind: 'paragraph', text: 'The leaves of the tree represent experiments. They make visible what remains open, evolving and available for documentation.' },
    ],
  },
]

export function publishedArticles(): BlogArticle[] {
  return blogArticles.filter(article => article.status === 'published')
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate) || a.id.localeCompare(b.id))
}

export function articleTitle(article: BlogArticle, language: Language) {
  return language === 'fr' ? article.titleFR : article.titleEN
}

export function articleContent(article: BlogArticle, language: Language) {
  return language === 'fr' ? article.contentFR : article.contentEN
}

export function articleDate(article: BlogArticle, language: Language) {
  const date = new Date(`${article.publicationDate}T12:00:00Z`)
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)
}
