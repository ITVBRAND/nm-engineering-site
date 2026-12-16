/**
 * Same-origin `/wp-json` (proxied in dev via nitro.devProxy, in prod via routeRules).
 */
export function useWpRestUrl(endpoint: string): string {
  const path = endpoint.replace(/^\//, '').replace(/^wp-json\/?/, '')
  return `/wp-json/${path}`
}