import { NextResponse } from 'next/server'

const statuses = new Set(['artist-researcher', 'association', 'institution', 'other'])

export async function POST(request: Request) {
  let data: unknown
  try { data = await request.json() } catch { return NextResponse.json({ error: 'invalid' }, { status: 400 }) }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const { status, email, message } = data as Record<string, unknown>
  if (typeof status !== 'string' || !statuses.has(status) || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof message !== 'string' || !message.trim() || message.length > 5000) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const endpoint = process.env.CONTACT_WEBHOOK_URL
  if (!endpoint) return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  try {
    const url = new URL(endpoint)
    if (url.protocol !== 'https:') return NextResponse.json({ error: 'unavailable' }, { status: 503 })
    const response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...(process.env.CONTACT_WEBHOOK_TOKEN ? { authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify({ status, email, message, source: 'SYSTEM SELF' }), cache: 'no-store', signal: AbortSignal.timeout(10000) })
    if (!response.ok) return NextResponse.json({ error: 'delivery' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'delivery' }, { status: 502 }) }
}
