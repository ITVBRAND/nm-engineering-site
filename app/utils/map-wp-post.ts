import type { NewsArticle, NewsCard } from '~/types/news'
import type { WpPost } from '~/types/wp-rest'
import { formatPostDate } from '~/utils/format-date'
import { sanitizeWpHtml } from '~/utils/sanitize-html'
import { stripHtml } from '~/utils/strip-html'
import { wpAssetUrl } from '~/utils/wp-asset-url'

function postLabel(order: number): string {
  return `Разбор ${String(order).padStart(2, '0')}`
}

function featuredFromPost(post: WpPost): { url: string, alt: string } {
  const media = post._embedded?.['wp:featuredmedia']?.[0]
  const title = stripHtml(post.title.rendered)
  return {
    url: wpAssetUrl(media?.source_url),
    alt: media?.alt_text || title,
  }
}

export function mapWpPostToNewsCard(post: WpPost, order = 1): NewsCard {
  const title = stripHtml(post.title.rendered)
  const { display, datetime } = formatPostDate(post.date)
  const image = featuredFromPost(post)

  return {
    id: post.id,
    slug: post.slug,
    title,
    excerpt: stripHtml(post.excerpt.rendered),
    image: image.url,
    imageAlt: image.alt,
    dateDisplay: display,
    dateIso: datetime,
    label: postLabel(order),
    href: `/news/${post.slug}`,
  }
}

export function mapWpPostToArticle(post: WpPost, order = 1): NewsArticle {
  const card = mapWpPostToNewsCard(post, order)
  return {
    ...card,
    contentHtml: sanitizeWpHtml(post.content.rendered),
  }
}