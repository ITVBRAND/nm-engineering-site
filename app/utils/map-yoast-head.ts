import type { YoastHeadJson } from '~/types/yoast-seo'
import { formatYoastRobots } from '~/utils/format-yoast-robots'
import {
  canonicalForPath,
  deepReplaceOrigin,
  replaceOriginInString,
} from '~/utils/rewrite-headless-urls'

export type MappedYoastHead = {
  title?: string
  description?: string
  robots?: string
  canonical?: string
  ogLocale?: string
  ogType?: string
  ogTitle?: string
  ogDescription?: string
  ogUrl?: string
  ogSiteName?: string
  ogImage?: string
  articlePublishedTime?: string
  articleModifiedTime?: string
  twitterCard?: string
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
  schemaJson?: Record<string, unknown>
}

function pickOgImage(
  image: YoastHeadJson['og_image'],
  wpOrigin: string,
  siteUrl: string,
): string | undefined {
  if (!image) {
    return undefined
  }

  let url: string | undefined
  if (typeof image === 'string') {
    url = image
  } else if (Array.isArray(image)) {
    url = image[0]?.url
  } else {
    url = image.url
  }

  return url ? replaceOriginInString(url, wpOrigin, siteUrl) : undefined
}

export function mapYoastHeadJson(
  json: YoastHeadJson,
  options: {
    wpOrigin: string
    siteUrl: string
    canonicalPath?: string
  },
): MappedYoastHead {
  const { wpOrigin, siteUrl, canonicalPath } = options

  const canonical = canonicalPath
    ? canonicalForPath(siteUrl, canonicalPath)
    : json.canonical
      ? replaceOriginInString(json.canonical, wpOrigin, siteUrl)
      : undefined

  const ogUrl = canonicalPath
    ? canonical
    : json.og_url
      ? replaceOriginInString(json.og_url, wpOrigin, siteUrl)
      : canonical

  let schemaJson: Record<string, unknown> | undefined
  if (json.schema && typeof json.schema === 'object') {
    schemaJson = deepReplaceOrigin(json.schema, wpOrigin, siteUrl) as Record<string, unknown>
  }

  return {
    title: json.title,
    description: json.description,
    robots: formatYoastRobots(json.robots),
    canonical,
    ogLocale: json.og_locale,
    ogType: json.og_type,
    ogTitle: json.og_title,
    ogDescription: json.og_description,
    ogUrl,
    ogSiteName: json.og_site_name,
    ogImage: pickOgImage(json.og_image, wpOrigin, siteUrl),
    articlePublishedTime: json.article_published_time,
    articleModifiedTime: json.article_modified_time,
    twitterCard: json.twitter_card,
    twitterTitle: json.twitter_title,
    twitterDescription: json.twitter_description,
    twitterImage: json.twitter_image
      ? replaceOriginInString(json.twitter_image, wpOrigin, siteUrl)
      : undefined,
    schemaJson,
  }
}