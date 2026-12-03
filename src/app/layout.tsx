import type { Metadata } from 'next'
import { PreferencesProvider } from '@/lib/preferences'
import { SiteShell } from '@/components/SiteShell'
import './globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
export const metadata: Metadata = { title: 'SYSTEM SELF', description: 'SYSTEM SELF — institutional site' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}><head><script dangerouslySetInnerHTML={{ __html: "try{var p=JSON.parse(localStorage.getItem('system-self-site-preferences')||'{}');if(p.theme==='black')document.documentElement.dataset.theme='black';if(p.language==='en')document.documentElement.lang='en'}catch(e){}" }} /></head><body><PreferencesProvider><SiteShell>{children}</SiteShell></PreferencesProvider></body></html> }
