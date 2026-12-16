<script setup lang="ts">
const { data: pages, pending, error } = await useWpPages('test-wp-pages', { per_page: 10 })
</script>

<template>
  <section class="frame">
    <div class="frame__inner" style="padding: calc(80 / 1440 * 100vw) 0;">
      <h1 class="heading-h2">
        Тест связи с WordPress (REST)
      </h1>

      <p v-if="pending" class="body">
        Загрузка...
      </p>
      <p v-else-if="error" class="body" style="color: var(--clr-accent-primary, #f00);">
        Ошибка: {{ error.message }}
      </p>

      <div v-else-if="pages?.length">
        <p class="body" style="margin-top: 1rem;">
          Данные пришли. Страниц: {{ pages.length }}
        </p>
        <ul class="body" style="margin-top: 1rem;">
          <li v-for="page in pages" :key="page.id">
            <strong>{{ page.title.rendered }}</strong>
            (slug: {{ page.slug }})
          </li>
        </ul>
      </div>

      <p v-else class="body" style="margin-top: 1rem;">
        Ответ пустой (в WP пока нет страниц — это нормально). Проверьте записи:
        <NuxtLink class="label" to="/test-posts">
          /test-posts
        </NuxtLink>
      </p>
    </div>
  </section>
</template>