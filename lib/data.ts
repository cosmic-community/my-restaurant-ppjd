import { getCosmic } from '@/lib/cosmic-preview'
import { hasStatus, getMetafieldValue } from '@/lib/cosmic'
import type { MenuCategory, MenuItem, Location, Review } from '@/types'

async function fetchObjects<T>(type: string): Promise<T[]> {
  const { cosmic, previewToken } = await getCosmic()
  try {
    const query = cosmic.objects
      .find({ type })
      .props(['id', 'title', 'slug', 'type', 'metadata', 'created_at', 'modified_at'])
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.objects ?? []) as T[]
  } catch (error) {
    console.error(`[cosmic] Failed to fetch "${type}":`, error)
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch ${type}`)
  }
}

export async function getMenuCategories(): Promise<MenuCategory[]> {
  const categories = await fetchObjects<MenuCategory>('menu-categories')
  return categories.sort((a, b) => {
    const orderA = Number(getMetafieldValue(a.metadata?.display_order)) || 0
    const orderB = Number(getMetafieldValue(b.metadata?.display_order)) || 0
    return orderA - orderB
  })
}

export async function getMenuItems(): Promise<MenuItem[]> {
  return fetchObjects<MenuItem>('menu-items')
}

export async function getLocations(): Promise<Location[]> {
  return fetchObjects<Location>('locations')
}

export async function getReviews(): Promise<Review[]> {
  const reviews = await fetchObjects<Review>('reviews')
  return reviews.sort((a, b) => {
    const dateA = Date.parse(getMetafieldValue(a.metadata?.review_date)) || 0
    const dateB = Date.parse(getMetafieldValue(b.metadata?.review_date)) || 0
    return dateB - dateA
  })
}