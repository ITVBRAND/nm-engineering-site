<script setup lang="ts">
import { siteRoutes } from '~/utils/site-nav'

const { data: posts, pending, error } = await useWpPosts('home-journal-posts', {
  per_page: 3,
  _embed: '1',
  orderby: 'date',
  order: 'desc',
})

const cards = computed(() =>
  (posts.value ?? []).map((post, index) => mapWpPostToNewsCard(post, index + 1)),
)
</script>

<template>
  <section class="frame journal" id="journal">
    <div class="frame__inner journal__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Инженерный журнал
          </p>
          <h2 class="heading-h2 section-head__title">
            Разборы разработки и испытаний
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Материалы о стендовых испытаниях, экспериментальных агрегатах и разработке механических трансмиссий.
        </p>
      </div>

      <p v-if="pending" class="body">
        Загрузка материалов журнала…
      </p>
      <p v-else-if="error" class="body">
        Не удалось загрузить материалы: {{ error.message }}
      </p>
      <div v-else-if="cards.length" class="journal__grid">
        <NuxtLink v-for="card in cards" :key="card.id" class="journal-card" :to="card.href">
          <div class="media journal-card__media">
            <WpImg
              :src="card.image"
              :alt="card.imageAlt"
              width="1232"
              height="492"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <span class="corner corner--tl" />
            <span class="corner corner--br" />
          </div>
          <p class="label journal-card__meta">
            <span>{{ card.label }}</span><span>//</span><time class="journal-card__date" :datetime="card.dateIso">{{ card.dateDisplay }}</time>
          </p>
          <h3 class="heading-h3 journal-card__title">
            {{ card.title }}
          </h3>
          <p class="body journal-card__text">
            {{ card.excerpt }}
          </p>
          <span class="label journal-card__more">[ Читать материал ]</span>
        </NuxtLink>
      </div>
      <p v-else class="body">
        Опубликованных материалов пока нет.
      </p>

      <NuxtLink class="btn button btn--primary section-cta" :to="siteRoutes.news">
        Все материалы
      </NuxtLink>
    </div>
  </section>
</template>