import { createBucketClient } from '@cosmicjs/sdk'

// Write client (server-side only). Reads that render pages use getCosmic().
export const cosmic = createBucketClient({
  bucketSlug: (process.env.COSMIC_BUCKET_SLUG || process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG) as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
  apiEnvironment: 'staging',
})

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getMetafieldList(field: unknown): string[] {
  if (field === null || field === undefined) return []
  if (Array.isArray(field)) {
    return field.map((f) => getMetafieldValue(f).trim()).filter((v) => v.length > 0)
  }
  if (typeof field === 'string') {
    return field
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v.length > 0)
  }
  const single = getMetafieldValue(field).trim()
  return single ? [single] : []
}

export function isTrue(field: unknown): boolean {
  if (typeof field === 'boolean') return field
  return getMetafieldValue(field).toLowerCase() === 'true'
}

export function formatPrice(field: unknown): string {
  const raw = getMetafieldValue(field).replace(/[^0-9.]/g, '')
  const num = Number(raw)
  if (!raw || Number.isNaN(num)) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
  }).format(num)
}

export function formatDate(field: unknown): string {
  const raw = getMetafieldValue(field)
  if (!raw) return ''
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}