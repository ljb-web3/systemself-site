import { NextResponse } from 'next/server'
import { statusValues, validWishes, type ContactStatus } from '@/lib/contact'

export async function POST(request: Request) {
  let data: unknown
  try { data = await request.json() } catch { return NextResponse.json({ error: 'invalid' }, { status: 400 }) }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const { status, wishes, email, message, mode, experiment, participation } = data as Record<string, unknown>
  if (typeof status !== 'string' || !statusValues.includes(status as ContactStatus) || !validWishes(status as ContactStatus, wishes) || (mode !== 'static' && mode !== 'dynamic') || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof message !== 'string' || message.length > 5000 || (mode === 'dynamic' && !message.trim())) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const endpoint = process.env.CONTACT_WEBHOOK_URL
  const needsExperiment = status === 'other' && wishes.includes('experiment')
  if (needsExperiment && (experiment !== 'hacking-connection' || (participation !== 'couple' && participation !== 'solo'))) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  // Supabase is authoritative when configured; never report success if storage fails.
  if (supabaseUrl || supabaseKey) {
    if (!supabaseUrl || !supabaseKey) return NextResponse.json({ error: 'unavailable' }, { status: 503 })
    try {
      const url = new URL('/rest/v1/contact_submissions', supabaseUrl)
      if (url.protocol !== 'https:') return NextResponse.json({ error: 'unavailable' }, { status: 503 })
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json', apikey: supabaseKey,
          // Legacy service-role JWTs need Authorization; opaque secret keys use apikey only.
          ...(!supabaseKey.startsWith('sb_secret_') ? { authorization: `Bearer ${supabaseKey}` } : {}),
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({ status, wishes, email, message, mode,
          experiment: needsExperiment ? experiment : null,
          participation: needsExperiment ? participation : null,
          source: 'SYSTEM SELF',
        }),
        cache: 'no-store', signal: AbortSignal.timeout(10000),
      })
      if (!response.ok) return NextResponse.json({ error: 'delivery' }, { status: 502 })
      return NextResponse.json({ ok: true })
    } catch { return NextResponse.json({ error: 'delivery' }, { status: 502 }) }
  }
  // Preserve the existing webhook for environments not yet migrated to Supabase.
  if (!endpoint) return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:') return NextResponse.json({ error: 'unavailable' }, { status: 503 })
    const response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...(process.env.CONTACT_WEBHOOK_TOKEN ? { authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify({ status, wishes, email, message, mode, ...(needsExperiment ? { experiment, participation } : {}), source: 'SYSTEM SELF' }), cache: 'no-store', signal: AbortSignal.timeout(10000) })
    if (!response.ok) return NextResponse.json({ error: 'delivery' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'delivery' }, { status: 502 }) }
}
