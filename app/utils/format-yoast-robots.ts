import type { YoastRobotsDirectives } from '~/types/yoast-seo'

export function formatYoastRobots(robots: YoastRobotsDirectives | undefined): string | undefined {
  if (!robots) {
    return undefined
  }

  const parts = Object.values(robots).filter((value) => typeof value === 'string' && value.length > 0)
  return parts.length > 0 ? parts.join(', ') : undefined
}