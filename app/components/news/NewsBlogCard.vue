<script setup lang="ts">
import type { NewsCard } from '~/types/news'

defineProps<{
  card: NewsCard
}>()
</script>

<template>
  <NuxtLink class="blog-card" :to="card.href">
    <div class="media blog-card__media">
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
    <div class="blog-card__body">
      <div class="blog-card__heading">
        <p class="label blog-card__meta">
          <span>{{ card.label }}</span><span>//</span><span class="blog-card__date">{{ card.dateDisplay }}</span>
        </p>
        <h3 class="heading-h3 blog-card__title">
          {{ card.title }}
        </h3>
        <p class="body blog-card__text">
          {{ card.excerpt }}
        </p>
      </div>
      <span class="label blog-card__more">[ Читать материал ]</span>
    </div>
  </NuxtLink>
</template>