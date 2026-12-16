import { getQuery, getRequestURL } from 'h3'
import { wpServerFetch } from '../../utils/wp-server-fetch'

/**
 * Proxies REST to OpenServer WordPress (https://nm-engine.local) in dev and prod.
 * Prefer this over routeRules/devProxy — routeRules proxy breaks in `nuxt dev`.
 */
export default defineEventHandler(async (event) => {
  const runtime = useRuntimeConfig()
  const origin = String(runtime.public.wpOrigin || '').replace(/\/$/, '')
  if (!origin) {
    throw createError({ statusCode: 500, statusMessage: 'NUXT_PUBLIC_WP_ORIGIN is not set' })
  }

  const requestUrl = getRequestURL(event)
  const target = `${origin}${requestUrl.pathname}`

  return wpServerFetch(target, { query: getQuery(event) })
})