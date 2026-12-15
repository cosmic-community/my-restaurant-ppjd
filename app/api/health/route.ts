import { NextResponse } from 'next/server'
import { getCosmic } from '@/lib/cosmic-preview'

export const dynamic = 'force-dynamic'

// Reports only whether config is present and whether reads work. Never returns secret values.
export async function GET() {
  const env = {
    COSMIC_BUCKET_SLUG: Boolean(process.env.COSMIC_BUCKET_SLUG),
    NEXT_PUBLIC_COSMIC_BUCKET_SLUG: Boolean(process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG),
    COSMIC_READ_KEY: Boolean(process.env.COSMIC_READ_KEY),
    COSMIC_WRITE_KEY: Boolean(process.env.COSMIC_WRITE_KEY),
  }
  const types = ['menu-categories', 'menu-items', 'locations', 'reviews']
  const results: Record<string, { ok: boolean; count?: number; status?: number; message?: string }> = {}
  const { cosmic } = await getCosmic()
  for (const type of types) {
    try {
      const res = await cosmic.objects.find({ type }).props(['id']).limit(100)
      results[type] = { ok: true, count: res.objects?.length ?? 0 }
    } catch (error) {
      const e = error as { status?: number; message?: string }
      results[type] = { ok: false, status: e?.status, message: e?.message }
    }
  }
  return NextResponse.json({ env, results })
}
