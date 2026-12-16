/** OpenServer tech domain (HTTPS). Node SSR uses wp-server-fetch with relaxed TLS in dev. */
const wpOrigin = process.env.NUXT_PUBLIC_WP_ORIGIN || 'https://nm-engine.local'
const isProduction = process.env.NODE_ENV === 'production'

function wpHostFromOrigin(origin: string): string {
  try {
    return new URL(origin).hostname
  } catch {
    return 'nm-engine.local'
  }
}

const wpHost = wpHostFromOrigin(wpOrigin)

/** ISR/SWR для контентных страниц (production node-server / совместимо с CDN). */
const contentCacheRouteRules = {
  '/': { swr: 3600 },
  '/about': { swr: 3600 },
  '/news': { swr: 600 },
  '/news/**': { swr: 600 },
} as const

export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxt/image'],

  image: {
    domains: [wpHost],
    quality: 80,
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        skipLibCheck: true,
      },
      exclude: ['../node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue'],
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      link: [
        {
          rel: 'preload',
          href: '/assets/fonts/MedeoSansVariable.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://cdn.prtner.ai/1.1.0/medeo.css',
        },
      ],
    },
  },

  css: [
    '~/assets/css/normalize.css',
    '~/assets/css/fonts.css',
    '~/assets/css/global.css',
    '~/assets/css/smooth-scroll.css',
    '~/assets/css/header.css',
    '~/assets/css/footer.css',
  ],

  runtimeConfig: {
    wpWebhookSecret: process.env.NUXT_WP_WEBHOOK_SECRET || '',
    /** Shared with WordPress NM_FORM_SUBMIT_SECRET (wp-config.php). */
    formSubmitSecret: process.env.NUXT_FORM_SUBMIT_SECRET || '',
    /** Fluent Forms: «Технический запрос» — одна форма на главной, about, news. */
    ffTechnicalFormId: process.env.NUXT_FF_TECHNICAL_FORM_ID || '',
    ffTechnicalFieldName: process.env.NUXT_FF_TECHNICAL_FIELD_NAME || 'input_text',
    ffTechnicalFieldContact: process.env.NUXT_FF_TECHNICAL_FIELD_CONTACT || 'input_text_1',
    ffTechnicalFieldArea: process.env.NUXT_FF_TECHNICAL_FIELD_AREA || 'dropdown',
    ffTechnicalFieldTask: process.env.NUXT_FF_TECHNICAL_FIELD_TASK || 'message',
    ffTechnicalFieldSource: process.env.NUXT_FF_TECHNICAL_FIELD_SOURCE || 'input_text_2',
    public: {
      wpOrigin,
      wpAssetHost: process.env.NUXT_PUBLIC_WP_ASSET_HOST || wpOrigin,
      /** Public headless URL (canonical / Open Graph). */
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://nm-engine.ru',
      /** Optional absolute URLs for Yoast `get_head` when WP path ≠ Nuxt path. */
      yoastHomeUrl: process.env.NUXT_PUBLIC_YOAST_HOME_URL || '',
      yoastAboutUrl: process.env.NUXT_PUBLIC_YOAST_ABOUT_URL || '',
      yoastNewsUrl: process.env.NUXT_PUBLIC_YOAST_NEWS_URL || '',
    },
  },

  // wp-json → server/routes/wp-json/[...].ts. SWR + media proxy в production.
  routeRules: {
    '/api/**': { cache: false },
    ...(isProduction
      ? {
          ...contentCacheRouteRules,
          '/wp-content/**': { proxy: `${wpOrigin}/wp-content/**` },
        }
      : {}),
  },

  nitro: {
    devProxy: isProduction
      ? {}
      : {
          '/wp-content': {
            target: wpOrigin,
            changeOrigin: true,
            secure: false,
          },
        },
  },
})