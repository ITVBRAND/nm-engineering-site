import { purgeRouteCache } from '../../utils/purge-route-cache'

type RevalidateBody = {
  paths?: string[]
  reason?: string
}

function readSecret(event: Parameters<typeof getHeader>[0]): string | undefined {
  const header =
    getHeader(event, 'x-nm-webhook-secret')
    || getHeader(event, 'authorization')?.replace(/^Bearer\s+/i, '')
  return header?.trim() || undefined
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const expected = String(config.wpWebhookSecret || '')

  if (!expected) {
    throw createError({
      statusCode: 503,
      statusMessage: 'NUXT_WP_WEBHOOK_SECRET не задан — вебхук отключён.',
    })
  }

  const provided = readSecret(event)
  if (!provided || !timingSafeEqual(expected, provided)) {
    throw createError({ statusCode: 401, statusMessage: 'Неверный секрет вебхука.' })
  }

  const body = await readBody<RevalidateBody>(event).catch(() => ({} as RevalidateBody))
  const cleared = await purgeRouteCache()

  const paths = Array.isArray(body.paths) ? body.paths.filter((p) => typeof p === 'string') : []
  const warmed: string[] = []

  if (paths.length > 0) {
    const nitroApp = useNitroApp()
    for (const path of paths) {
      if (!path.startsWith('/') || path.startsWith('//')) {
        continue
      }
      try {
        await nitroApp.localFetch(path, { method: 'GET' })
        warmed.push(path)
      } catch {
        // Warmup is best-effort (404 slug etc.)
      }
    }
  }

  return {
    ok: true,
    cleared,
    warmed,
    reason: body.reason ?? null,
  }
})

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false
  }
  let out = 0
  for (let i = 0; i < a.length; i++) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return out === 0
}