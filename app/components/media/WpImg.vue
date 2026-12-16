<script setup lang="ts">
type WpImgProps = {
  src: string
  alt: string
  width: number
  height: number
  loading?: 'lazy' | 'eager'
  fetchpriority?: 'high' | 'low' | 'auto'
  sizes?: string
}

const props = withDefaults(defineProps<WpImgProps>(), {
  loading: 'lazy',
  fetchpriority: 'auto',
})

/** WP media via same-origin proxy or remote host; static /assets stay plain img. */
const useNuxtImage = computed(() => {
  const src = props.src
  return src.startsWith('/wp-content/')
    || src.startsWith('http://')
    || src.startsWith('https://')
})
</script>

<template>
  <NuxtImg
    v-if="useNuxtImage"
    :src="props.src"
    :alt="props.alt"
    :width="props.width"
    :height="props.height"
    :loading="props.loading"
    :fetchpriority="props.fetchpriority"
    :sizes="props.sizes"
    format="webp"
    decoding="async"
  />
  <img
    v-else
    :src="props.src"
    :alt="props.alt"
    :width="props.width"
    :height="props.height"
    :loading="props.loading"
    :fetchpriority="props.fetchpriority"
    decoding="async"
  >
</template>