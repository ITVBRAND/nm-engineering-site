/** Yoast SEO `yoast_head_json` / `get_head` → `json` (subset we map to Nuxt head). */

export type YoastRobotsDirectives = Record<string, string>

export type YoastOgImage = {
  url?: string
  width?: number
  height?: number
  alt?: string
}

export type YoastHeadJson = {
  title?: string
  description?: string
  robots?: YoastRobotsDirectives
  canonical?: string
  og_locale?: string
  og_type?: string
  og_title?: string
  og_description?: string
  og_url?: string
  og_site_name?: string
  og_image?: YoastOgImage[] | YoastOgImage | string
  article_published_time?: string
  article_modified_time?: string
  twitter_card?: string
  twitter_title?: string
  twitter_description?: string
  twitter_image?: string
  schema?: Record<string, unknown>
}

export type YoastGetHeadResponse = {
  html: string
  json: YoastHeadJson
  status: number
}