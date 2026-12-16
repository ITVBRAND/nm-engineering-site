<script setup lang="ts">
import '~/assets/css/pages/news-single.css'

import { mapWpPostToArticle, mapWpPostToNewsCard } from '~/utils/map-wp-post'
import { siteRoutes } from '~/utils/site-nav'

const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data: post } = await useWpPostBySlug(slug.value)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Запись не найдена' })
}

const article = computed(() => mapWpPostToArticle(post.value!))

const { data: relatedPosts } = await useWpPosts(`news-related-${slug.value}`, {
  per_page: 4,
  _embed: '1',
  orderby: 'date',
  order: 'desc',
})

const relatedCards = computed(() =>
  (relatedPosts.value ?? [])
    .filter((p) => p.slug !== slug.value)
    .slice(0, 3)
    .map((p, index) => mapWpPostToNewsCard(p, index + 1)),
)

const postCanonicalPath = computed(() => `/news/${slug.value}`)

useYoastSeo({
  headJson: computed(() => post.value?.yoast_head_json),
  yoastUrl: computed(() => post.value?.link),
  canonicalPath: postCanonicalPath,
})

useNewsSingleScripts()

async function shareArticle() {
  if (!article.value || !import.meta.client) {
    return
  }
  const url = window.location.href
  if (navigator.share) {
    await navigator.share({ title: article.value.title, url })
    return
  }
  await navigator.clipboard.writeText(url)
}
</script>

<template>
  <template v-if="article">
    <section class="frame post-header">
      <div class="frame__inner post-header__inner">
        <nav class="label post-header__breadcrumbs" aria-label="Breadcrumb">
          <NuxtLink :to="siteRoutes.home">
            Главная
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <NuxtLink :to="siteRoutes.news">
            Инженерный журнал
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">
            {{ article.label }}
          </span>
        </nav>
        <div class="post-header__meta">
          <p class="label post-header__category">
            <span class="post-header__marker" aria-hidden="true" />
            {{ article.label }}  //  Журнал
          </p>
          <time class="label post-header__date" :datetime="article.dateIso">
            {{ article.dateDisplay }}
          </time>
        </div>
        <div class="post-header__intro">
          <h1 class="heading-h1 post-header__title">
            {{ article.title }}
          </h1>
          <p class="body post-header__lead">
            {{ article.excerpt }}
          </p>
        </div>
        <figure class="post-header__figure">
          <div class="media post-header__cover">
            <WpImg
              :src="article.image"
              :alt="article.imageAlt"
              width="1232"
              height="492"
              loading="eager"
              fetchpriority="high"
              sizes="(max-width: 768px) 100vw, 1232px"
            />
            <span class="corner corner--tl" />
            <span class="corner corner--br" />
          </div>
          <figcaption class="label post-header__caption">
            FIG. 01 // {{ article.title }} · иллюстрация к материалу
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="frame post-body">
      <div class="frame__inner post-body__inner">
        <div class="post-article post-article--wp body" v-html="article.contentHtml" />
      </div>
    </section>

    <section class="frame post-nav">
      <div class="frame__inner post-nav__inner">
        <div class="label post-nav__actions">
          <NuxtLink :to="siteRoutes.news">
            [ ← Все материалы ]
          </NuxtLink>
          <button class="label post-nav__share" type="button" @click="shareArticle">
            [ Поделиться ↗ ]
          </button>
        </div>
      </div>
    </section>

    <section v-if="relatedCards.length" class="frame post-related">
      <div class="frame__inner post-related__inner">
        <div class="post-related__grid">
          <div class="post-related__intro">
            <p class="label eyebrow">
              Журнал
            </p>
            <h2 class="heading-h2 post-related__title">
              Читайте также
            </h2>
            <p class="body post-related__summary">
              Другие материалы из инженерного журнала NM Engineering.
            </p>
          </div>
          <div class="post-related__cards">
            <NewsBlogCard v-for="card in relatedCards" :key="card.id" :card="card" />
          </div>
        </div>
      </div>
    </section>

    <HomeFrameSpacer />
    <HomeContact id-prefix="post-contact-" />
  </template>
</template>