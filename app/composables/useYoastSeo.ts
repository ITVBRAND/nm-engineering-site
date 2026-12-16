import type { MaybeRef } from 'vue'

import type { YoastGetHeadResponse, YoastHeadJson } from '~/types/yoast-seo'
import { mapYoastHeadJson } from '~/utils/map-yoast-head'
import { yoastUrlForNuxtPath } from '~/utils/yoast-url-for-path'

type UseYoastSeoOptions = {
  yoastUrl?: MaybeRef<string | undefined>
  headJson?: MaybeRef<YoastHeadJson | undefined>
  canonicalPath?: MaybeRef<string | undefined>
}

type UseYoastSeoForPathOptions = {
  canonicalPath?: MaybeRef<string | undefined>
}

function useYoastHeadConfig(): {
  wpOrigin: string
  siteUrl: string
  overrides: { home?: string; about?: string; news?: string }
} {
  const { public: pub } = useRuntimeConfig()
  const wpOrigin = String(pub.wpOrigin || '')
  const siteUrl = String(pub.siteUrl || pub.wpOrigin || '')

  return {
    wpOrigin,
    siteUrl,
    overrides: {
      home: String(pub.yoastHomeUrl || '') || undefined,
      about: String(pub.yoastAboutUrl || '') || undefined,
      news: String(pub.yoastNewsUrl || '') || undefined,
    },
  }
}

async function fetchYoastHead(yoastUrl: string): Promise<YoastHeadJson | null> {
  try {
    const response = await wpRestFetch<YoastGetHeadResponse>('yoast/v1/get_head', {
      query: { url: yoastUrl },
    })
    if (response.status >= 400 || !response.json) {
      return null
    }
    return response.json
  } catch {
    return null
  }
}

/**
 * Yoast → Nuxt head. Must stay synchronous (no await before useSeoMeta / useHead).
 */
export function useYoastSeo(options: UseYoastSeoOptions): void {
  const yoastUrlRef = toRef(options.yoastUrl)
  const headJsonRef = toRef(options.headJson)
  const canonicalPathRef = toRef(options.canonicalPath)
  const { wpOrigin, siteUrl } = useYoastHeadConfig()

  const { data } = useAsyncData(
    () => {
      if (headJsonRef.value) {
        return `yoast-json-${canonicalPathRef.value ?? 'post'}`
      }
      return `yoast-url-${yoastUrlRef.value ?? 'none'}`
    },
    async () => {
      if (headJsonRef.value) {
        return headJsonRef.value
      }
      const fallbackUrl = yoastUrlRef.value
      if (!fallbackUrl) {
        return null
      }
      return fetchYoastHead(fallbackUrl)
    },
    { watch: [yoastUrlRef, headJsonRef, canonicalPathRef] },
  )

  const mapped = computed(() => {
    const json = data.value
    if (!json) {
      return null
    }
    return mapYoastHeadJson(json, {
      wpOrigin,
      siteUrl,
      canonicalPath: canonicalPathRef.value,
    })
  })

  useSeoMeta({
    title: () => mapped.value?.title,
    description: () => mapped.value?.description,
    robots: () => mapped.value?.robots,
    ogLocale: () => mapped.value?.ogLocale,
    ogType: () => mapped.value?.ogType,
    ogTitle: () => mapped.value?.ogTitle,
    ogDescription: () => mapped.value?.ogDescription,
    ogUrl: () => mapped.value?.ogUrl,
    ogSiteName: () => mapped.value?.ogSiteName,
    ogImage: () => mapped.value?.ogImage,
    articlePublishedTime: () => mapped.value?.articlePublishedTime,
    articleModifiedTime: () => mapped.value?.articleModifiedTime,
    twitterCard: () => mapped.value?.twitterCard,
    twitterTitle: () => mapped.value?.twitterTitle ?? mapped.value?.ogTitle,
    twitterDescription: () => mapped.value?.twitterDescription ?? mapped.value?.ogDescription,
    twitterImage: () => mapped.value?.twitterImage ?? mapped.value?.ogImage,
  })

  useHead({
    link: () =>
      mapped.value?.canonical
        ? [{ rel: 'canonical', href: mapped.value.canonical }]
        : [],
    script: () =>
      mapped.value?.schemaJson
        ? [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(mapped.value.schemaJson),
          }]
        : [],
  })
}

export function useYoastSeoForPath(
  path: string,
  options: UseYoastSeoForPathOptions = {},
): void {
  const canonicalPathRef = toRef(options.canonicalPath ?? path)
  const { wpOrigin, overrides } = useYoastHeadConfig()
  const yoastUrl = computed(() => yoastUrlForNuxtPath(path, wpOrigin, overrides))

  useYoastSeo({
    yoastUrl,
    canonicalPath: canonicalPathRef,
  })
}