/** Internal routes aligned with verstka pages → Nuxt routes. */

export const siteRoutes = {
  home: '/',
  about: '/about',
  news: '/news',
} as const

/** Hash links on the homepage sections; on other pages prefix with `/`. */
export function homeSection(hash: string): string {
  const id = hash.startsWith('#') ? hash : `#${hash}`
  return `${siteRoutes.home}${id}`
}