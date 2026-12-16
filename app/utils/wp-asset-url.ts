const FALLBACK_NEWS_IMAGE = '/assets/img/blog-featured.png'

export function wpAssetUrl(remoteUrl: string | undefined | null): string {
  if (!remoteUrl) {
    return FALLBACK_NEWS_IMAGE
  }

  const config = useRuntimeConfig()
  const host = String(config.public.wpAssetHost || config.public.wpOrigin || '').replace(/\/$/, '')

  if (host && remoteUrl.startsWith(host)) {
    const path = remoteUrl.slice(host.length)
    return path.startsWith('/') ? path : `/${path}`
  }

  try {
    const parsed = new URL(remoteUrl)
    if (parsed.pathname.startsWith('/wp-content/')) {
      return parsed.pathname
    }
  } catch {
    return FALLBACK_NEWS_IMAGE
  }

  return remoteUrl
}