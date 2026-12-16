const TRAILING_SLASH = /\/$/

export function normalizeOrigin(origin: string): string {
  return origin.replace(TRAILING_SLASH, '')
}

/** Replace WP site URLs in SEO output with the public headless origin. */
export function replaceOriginInString(value: string, wpOrigin: string, siteUrl: string): string {
  const from = normalizeOrigin(wpOrigin)
  const to = normalizeOrigin(siteUrl)
  if (!from || !to || from === to) {
    return value
  }
  return value.split(from).join(to)
}

export function deepReplaceOrigin(
  value: unknown,
  wpOrigin: string,
  siteUrl: string,
): unknown {
  if (typeof value === 'string') {
    return replaceOriginInString(value, wpOrigin, siteUrl)
  }

  if (Array.isArray(value)) {
    return value.map((entry) => deepReplaceOrigin(entry, wpOrigin, siteUrl))
  }

  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(record).map(([key, entry]) => [
        key,
        deepReplaceOrigin(entry, wpOrigin, siteUrl),
      ]),
    )
  }

  return value
}

export function canonicalForPath(siteUrl: string, path: string): string {
  const base = normalizeOrigin(siteUrl)
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  if (normalizedPath === '/') {
    return `${base}/`
  }
  return `${base}${normalizedPath.replace(TRAILING_SLASH, '')}`
}