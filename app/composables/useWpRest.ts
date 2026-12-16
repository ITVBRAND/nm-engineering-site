import type { WpCategory, WpPage, WpPost } from '~/types/wp-rest'
import type { NewsCategoryOption } from '~/types/news'
import { mapWpPostToNewsCard } from '~/utils/map-wp-post'
import { wpServerFetch } from '~/utils/wp-server-fetch'

type WpRestFetchOptions = {
  query?: Record<string, string | number | boolean | undefined>
}

export async function wpRestFetch<T>(
  endpoint: string,
  options: WpRestFetchOptions = {},
): Promise<T> {
  const path = useWpRestUrl(endpoint)
  const query = options.query

  if (import.meta.server) {
    const { public: { wpOrigin } } = useRuntimeConfig()
    const origin = String(wpOrigin || '').replace(/\/$/, '')
    return wpServerFetch<T>(`${origin}${path}`, { query })
  }

  return $fetch<T>(path, { query })
}

export function useWpPosts(
  key: string,
  query?: WpRestFetchOptions['query'],
) {
  return useAsyncData(key, () =>
    wpRestFetch<WpPost[]>('wp/v2/posts', { query }),
  )
}

export function useWpPostBySlug(slug: string) {
  return useAsyncData(
    `wp-post-slug-${slug}`,
    async () => {
      const posts = await wpRestFetch<WpPost[]>('wp/v2/posts', {
        query: { slug, _embed: '1' },
      })
      const post = posts[0]
      if (!post) {
        throw createError({ statusCode: 404, statusMessage: 'Запись не найдена' })
      }
      return post
    },
  )
}

export function useWpNewsCategories() {
  return useAsyncData('wp-news-categories', async () => {
    const rows = await wpRestFetch<WpCategory[]>('wp/v2/categories', {
      query: { per_page: 100, orderby: 'name', order: 'asc', hide_empty: true },
    })
    return rows.map(
      (row): NewsCategoryOption => ({
        id: row.id,
        name: row.name,
        slug: row.slug,
      }),
    )
  })
}

export function useNewsArchive(categoryId?: Ref<number | undefined>) {
  const categoryRef = categoryId ?? ref<number | undefined>(undefined)

  return useAsyncData(
    () => (categoryRef.value ? `news-archive-${categoryRef.value}` : 'news-archive'),
    async () => {
      const query: Record<string, string | number | boolean | undefined> = {
        per_page: 24,
        _embed: '1',
        orderby: 'date',
        order: 'desc',
      }
      if (categoryRef.value) {
        query.categories = categoryRef.value
      }

      const posts = await wpRestFetch<WpPost[]>('wp/v2/posts', { query })
      return posts.map((post, index) => mapWpPostToNewsCard(post, index + 1))
    },
    { watch: [categoryRef] },
  )
}

export function useWpPages(
  key: string,
  query?: WpRestFetchOptions['query'],
) {
  return useAsyncData(key, () =>
    wpRestFetch<WpPage[]>('wp/v2/pages', { query }),
  )
}