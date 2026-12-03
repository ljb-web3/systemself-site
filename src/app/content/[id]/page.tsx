import { redirect } from 'next/navigation'
import { contentPaths } from '@/lib/routes'
import type { ContentId } from '@/content/schema'
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const path = contentPaths[id as ContentId]?.fr; redirect(path ?? '/') }
