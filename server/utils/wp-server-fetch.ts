import type { NitroFetchOptions } from 'nitropack/types'

async function withOpenServerTls<T>(fn: () => Promise<T>): Promise<T> {
  if (!import.meta.dev) {
    return fn()
  }

  const previous = process.env.NODE_TLS_REJECT_UNAUTHORIZED
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
  try {
    return await fn()
  } finally {
    if (previous === undefined) {
      delete process.env.NODE_TLS_REJECT_UNAUTHORIZED
    } else {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = previous
    }
  }
}

export async function wpServerFetch<T>(
  absoluteUrl: string,
  options: NitroFetchOptions<'json'> = {},
): Promise<T> {
  return withOpenServerTls(() => $fetch<T>(absoluteUrl, options))
}