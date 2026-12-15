export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at: string
  modified_at: string
}

export interface MenuCategory extends CosmicObject {
  type: 'menu-categories'
  metadata: {
    name?: string
    description?: string
    display_order?: number | string
  }
}

export interface MenuItem extends CosmicObject {
  type: 'menu-items'
  metadata: {
    name?: string
    description?: string
    price?: number | string
    image?: CosmicImage
    category?: MenuCategory
    dietary_info?: unknown
    featured?: boolean | string
  }
}

export interface Location extends CosmicObject {
  type: 'locations'
  metadata: {
    name?: string
    address?: string
    phone?: string
    email?: string
    image?: CosmicImage
    hours?: string
    reservation_info?: string
    reservation_url?: string
  }
}

export interface Review extends CosmicObject {
  type: 'reviews'
  metadata: {
    reviewer_name?: string
    rating?: number | string
    review_text?: string
    review_date?: string
    location?: Location
    featured?: boolean | string
  }
}