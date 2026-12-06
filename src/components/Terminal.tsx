import { BrandText } from './BrandText'
import type { ReactNode } from 'react'
// Reuses the rectangular, mono, thin-border model from the source EntranceWarning.
export function Terminal({ title, titleId, children, className = '' }: { title: string; titleId?: string; children: ReactNode; className?: string }) {
  return <div className={`terminal ${className}`}><h2 id={titleId} className="terminal-title"><BrandText text={title} /><span aria-hidden="true">_</span></h2><div className="terminal-body">{children}</div></div>
}
