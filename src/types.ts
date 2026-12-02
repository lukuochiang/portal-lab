export interface AIProduct {
  id: string
  name: string
  slug: string
  description: string
  category: string[]
  website: string
  logo?: string
  mark: string
  accent: string
  featured?: boolean
  addedAt?: string
  features?: string[]
  platforms?: string[]
}

export interface Category {
  id: string
  label: string
  description: string
}
