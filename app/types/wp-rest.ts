import type { YoastHeadJson } from '~/types/yoast-seo'

/** Minimal WP REST shapes (hand-written; REST chosen instead of GraphQL for this project). */

export type WpRenderedString = {
  rendered: string
  protected?: boolean
}

export type WpFeaturedMedia = {
  source_url?: string
  alt_text?: string
}

export type WpPostEmbedded = {
  'wp:featuredmedia'?: WpFeaturedMedia[]
}

export type WpPost = {
  id: number
  slug: string
  link: string
  date: string
  title: WpRenderedString
  content: WpRenderedString
  excerpt: WpRenderedString
  featured_media: number
  categories: number[]
  yoast_head_json?: YoastHeadJson
  _embedded?: WpPostEmbedded
}

export type WpCategory = {
  id: number
  name: string
  slug: string
  count: number
}

export type WpPage = {
  id: number
  slug: string
  link: string
  title: WpRenderedString
  content: WpRenderedString
}