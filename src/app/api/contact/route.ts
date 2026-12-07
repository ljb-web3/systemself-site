import { NextResponse } from 'next/server'
import { statusValues, validWishes, type ContactStatus } from '@/lib/contact'

export async function POST(request: Request) {
  let data: unknown
  try { data = await request.json() } catch { return NextResponse.json({ error: 'invalid' }, { status: 400 }) }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const { status, wishes, name, email, message, mode } = data as Record<string, unknown>
  if (typeof status !== 'string' || !statusValues.includes(status as ContactStatus) || !validWishes(status as ContactStatus, wishes) || (mode !== 'static' && mode !== 'dynamic') || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof message !== 'string' || message.length > 5000 || (mode === 'static' ? typeof name !== 'string' || !name.trim() || name.length > 200 : !message.trim())) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const endpoint = process.env.CONTACT_WEBHOOK_URL
  if (!endpoint) return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:') return NextResponse.json({ error: 'unavailable' }, { status: 503 })
    const response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...(process.env.CONTACT_WEBHOOK_TOKEN ? { authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify({ status, wishes, email, message, mode, ...(mode === 'static' ? { name: (name as string).trim() } : {}), source: 'SYSTEM SELF' }), cache: 'no-store', signal: AbortSignal.timeout(10000) })
    if (!response.ok) return NextResponse.json({ error: 'delivery' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'delivery' }, { status: 502 }) }
}
