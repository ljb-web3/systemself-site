'use client'

import Link from 'next/link'
import { usePreferences } from '@/lib/preferences'
import { routes } from '@/lib/routes'

export function TreeReturnLink({ className = '' }: { className?: string }) {
  const { language, setMode } = usePreferences()
  return <Link className={`tree-return-link ${className}`} href={routes.mode('dynamic', language)} onClick={() => setMode('dynamic')} aria-label={language === 'fr' ? "Retour à l’arbre cybernétique" : 'Back to the cybernetic tree'}>
    <span aria-hidden="true">←</span> {language === 'fr' ? 'RETOUR' : 'BACK'}
  </Link>
}
