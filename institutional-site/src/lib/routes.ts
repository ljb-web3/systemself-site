import type { ContentId } from '@/content/schema'
export type NavigationMode = 'static' | 'dynamic'
export const routes = { home: '/', static: '/static', dynamic: '/dynamic', content: (id: ContentId) => `/content/${id}`, historyEvent: (id: string) => `/history/${id}`, experiment: (id: string) => `/experiments/${id}` }
