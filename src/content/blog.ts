import type { Localized } from './schema'

export type BlogArticle = {
  id: string
  publishedAt?: string
  copy: Localized<{ title: string; summary?: string; paragraphs: string[] }>
}

/** Articles are added here once their bilingual editorial copy is approved. */
export const blogArticles: BlogArticle[] = []
