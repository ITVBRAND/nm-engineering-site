<script setup lang="ts">
import type { NewsCategoryOption } from '~/types/news'

const props = defineProps<{
  categories: NewsCategoryOption[]
  activeSlug: string | null
}>()

const emit = defineEmits<{
  select: [slug: string | null]
}>()

function isActive(slug: string | null): boolean {
  return props.activeSlug === slug
}
</script>

<template>
  <div class="blog-filters__group" role="group" aria-label="Рубрики журнала">
    <button
      class="button blog-filter"
      :class="{ 'blog-filter--active': isActive(null) }"
      type="button"
      @click="emit('select', null)"
    >
      Все
    </button>
    <button
      v-for="item in categories"
      :key="item.id"
      class="button blog-filter"
      :class="{ 'blog-filter--active': isActive(item.slug) }"
      type="button"
      @click="emit('select', item.slug)"
    >
      {{ item.name }}
    </button>
  </div>
</template>