import { cookies } from 'next/headers'
import { createBucketClient } from '@cosmicjs/sdk'

export const COSMIC_PREVIEW_COOKIE = 'cosmic_preview'

export async function getPreviewToken(): Promise<string | undefined> {
  try {
    const store = await cookies()
    return store.get(COSMIC_PREVIEW_COOKIE)?.value
  } catch {
    return undefined
  }
}

export async function getCosmic(previewToken?: string) {
  const token = previewToken || (await getPreviewToken())
  const cosmic = createBucketClient({
    bucketSlug: (process.env.COSMIC_BUCKET_SLUG || process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG) as string,
    readKey: process.env.COSMIC_READ_KEY as string,
    writeKey: process.env.COSMIC_WRITE_KEY,
    // Match the write client in lib/cosmic.ts. Preview requests use the token instead.
    ...(token ? { previewToken: token } : { apiEnvironment: 'staging' as const }),
  })
  return { cosmic, previewToken: token }
}
