import { normalizeOrigin } from '~/utils/rewrite-headless-urls'

export type YoastPathOverrides = {
  home?: string
  about?: string
  news?: string
}

/**
 * Maps a Nuxt route path to the absolute URL Yoast indexes (`get_head?url=`).
 * Create matching WP pages (or overrides via env) for static routes.
 */
export function yoastUrlForNuxtPath(
  path: string,
  wpOrigin: string,
  overrides: YoastPathOverrides = {},
): string {
  const base = normalizeOrigin(wpOrigin)
  const normalized = path.startsWith('/') ? path : `/${path}`
  const withoutTrailing = normalized.replace(/\/$/, '') || '/'

  if (withoutTrailing === '/') {
    return ensureTrailingSlash(overrides.home ?? `${base}/`)
  }
  if (withoutTrailing === '/about') {
    return ensureTrailingSlash(overrides.about ?? `${base}/about/`)
  }
  if (withoutTrailing === '/news') {
    return ensureTrailingSlash(overrides.news ?? `${base}/news/`)
  }

  return ensureTrailingSlash(`${base}${withoutTrailing}`)
}

function ensureTrailingSlash(url: string): string {
  return url.endsWith('/') ? url : `${url}/`
}