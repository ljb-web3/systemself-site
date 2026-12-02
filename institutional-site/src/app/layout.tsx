import type { Metadata } from 'next'
import { PreferencesProvider } from '@/lib/preferences'
import { SiteShell } from '@/components/SiteShell'
import './globals.css'
export const metadata: Metadata = { title: 'SYSTEM SELF', description: 'SYSTEM SELF — institutional site' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr"><body><PreferencesProvider><SiteShell>{children}</SiteShell></PreferencesProvider></body></html> }
