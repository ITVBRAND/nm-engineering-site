<script setup lang="ts">
import '~/assets/css/pages/news-archive.css'

import { chunkArray } from '~/utils/chunk-array'
const route = useRoute()
const router = useRouter()

const categorySlug = computed(() => {
  const value = route.query.category
  return typeof value === 'string' && value.length > 0 ? value : null
})

const { data: categories } = await useWpNewsCategories()

const activeCategoryId = computed(() => {
  const slug = categorySlug.value
  if (!slug || !categories.value?.length) {
    return undefined
  }
  return categories.value.find((item) => item.slug === slug)?.id
})

const unknownCategory = computed(
  () => Boolean(categorySlug.value && categories.value && activeCategoryId.value === undefined),
)

const { data: cards, pending, error } = await useNewsArchive(activeCategoryId)

const newsCanonicalPath = computed(() => {
  const slug = categorySlug.value
  return slug ? `/news?category=${encodeURIComponent(slug)}` : '/news'
})

useYoastSeoForPath('/news', { canonicalPath: newsCanonicalPath })

function onCategorySelect(slug: string | null) {
  if (!slug) {
    router.push({ path: '/news', query: {} })
    return
  }
  router.push({ path: '/news', query: { category: slug } })
}

const featured = computed(() => cards.value?.[0] ?? null)
const listCards = computed(() => (cards.value && cards.value.length > 1 ? cards.value.slice(1) : cards.value ?? []))
const listRows = computed(() => chunkArray(listCards.value, 3))

useNewsPageScripts()
</script>

<template>
  <section class="frame blog-hero">
    <div class="frame__inner blog-hero__inner">
      <div class="blog-hero__heading">
        <p class="label eyebrow">
          Блог
        </p>
        <h1 class="heading-h1 blog-hero__title">
          Инженерный журнал
        </h1>
      </div>
      <p class="body blog-hero__summary">
        Разборы инженерных решений, эксперименты с двигателями и технические материалы из практики команды.
      </p>
    </div>
  </section>

  <section v-if="pending" class="frame">
    <div class="frame__inner">
      <p class="body">
        Загрузка материалов…
      </p>
    </div>
  </section>

  <section v-else-if="error" class="frame">
    <div class="frame__inner">
      <p class="body">
        Не удалось загрузить записи: {{ error.message }}
      </p>
    </div>
  </section>

  <template v-else-if="cards?.length">
    <section v-if="featured" class="frame blog-featured">
      <div class="frame__inner blog-featured__inner">
        <div class="blog-featured__layout">
          <div class="media blog-featured__media">
            <WpImg
              :src="featured.image"
              :alt="featured.imageAlt"
              width="1024"
              height="768"
              loading="eager"
              fetchpriority="high"
              sizes="(max-width: 768px) 100vw, 1024px"
            />
            <span class="corner corner--tl" />
            <span class="corner corner--br" />
          </div>
          <NuxtLink class="blog-featured__copy" :to="featured.href">
            <div class="blog-featured__body">
              <div class="blog-featured__heading">
                <p class="label blog-featured__meta blog-featured__meta-desktop">
                  <span>{{ featured.label }}</span>
                  <span>//</span>
                  <span class="blog-featured__date">{{ featured.dateDisplay }}</span>
                </p>
                <p class="label blog-featured__meta blog-featured__meta-mobile">
                  {{ featured.label }}  //  Журнал
                </p>
                <h2 class="heading-h2 blog-featured__title">
                  {{ featured.title }}
                </h2>
              </div>
              <p class="body blog-featured__text">
                {{ featured.excerpt }}
              </p>
            </div>
            <span class="label blog-featured__more">
              <span class="blog-featured__more-desktop">[ Читать материал ]</span>
              <span class="blog-featured__more-mobile">[ Читать материал ↗ ]</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="frame blog-filters">
      <div class="frame__inner blog-filters__inner">
        <h2 class="heading-h2 blog-filters__title">
          Все материалы
        </h2>
        <div class="blog-filters__bar">
          <NewsCategoryFilters
            v-if="categories?.length"
            :categories="categories"
            :active-slug="categorySlug"
            @select="onCategorySelect"
          />
          <p v-else class="label blog-filters__index">
            Рубрики появятся после категорий в WordPress.
          </p>
          <p class="label blog-filters__index">
            [ Index / Рубрикатор ]
          </p>
        </div>
      </div>
    </section>

    <section v-if="listRows.length" class="frame blog-list">
      <div class="frame__inner blog-list__inner">
        <div v-for="(row, rowIndex) in listRows" :key="rowIndex" class="blog-list__grid">
          <NewsBlogCard v-for="card in row" :key="card.id" :card="card" />
        </div>
      </div>
    </section>
  </template>

  <section v-else class="frame">
    <div class="frame__inner">
      <p v-if="unknownCategory" class="body">
        Рубрика «{{ categorySlug }}» не найдена.
        <NuxtLink to="/news">
          Показать все материалы
        </NuxtLink>
      </p>
      <p v-else class="body">
        Пока нет опубликованных материалов в WordPress (тип записи <code>post</code>).
      </p>
    </div>
  </section>

  <HomeFrameSpacer />
  <HomeContact id-prefix="news-contact-" />
</template>