/**
 * Clears Nitro SWR/HTML cache for prerendered routes (routeRules `swr`).
 */
export async function purgeRouteCache(): Promise<number> {
  const cache = useStorage('cache')
  const keys = await cache.getKeys('nitro/routes')
  await Promise.all(keys.map((key) => cache.removeItem(key)))
  return keys.length
}