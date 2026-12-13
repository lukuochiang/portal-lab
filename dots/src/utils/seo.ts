export const SITE_URL = 'https://dots.nastu.net'
export const DEFAULT_DESCRIPTION =
  'Discover and explore AI assistants, agents, search tools, creative applications, and the latest AI products.'
const OG_IMAGE = `${SITE_URL}/og.png`

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

interface SeoOptions {
  title?: string
  description?: string
  path?: string
}

export function applySeo({ title, description = DEFAULT_DESCRIPTION, path = '/' }: SeoOptions) {
  const pageTitle = title ?? 'Dots — Discover the AI Universe'
  const url = `${SITE_URL}${path}`

  document.title = pageTitle
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', pageTitle)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', OG_IMAGE)
  setMeta('name', 'twitter:title', pageTitle)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', OG_IMAGE)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}
