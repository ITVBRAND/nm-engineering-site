<script setup lang="ts">
const { data: posts, pending, error } = await useWpPosts('test-wp-posts', { per_page: 10 })
</script>

<template>
  <section class="frame">
    <div class="frame__inner" style="padding: calc(80 / 1440 * 100vw) 0;">
      <h1 class="heading-h2">
        Записи (post) из WordPress
      </h1>

      <p v-if="pending" class="body">
        Загрузка...
      </p>
      <p v-else-if="error" class="body" style="color: var(--clr-accent-primary, #f00);">
        Ошибка: {{ error.message }}
      </p>
      <ul v-else-if="posts?.length" class="body" style="margin-top: 1rem;">
        <li v-for="post in posts" :key="post.id">
          <strong>{{ post.title.rendered }}</strong>
          — {{ post.slug }}
        </li>
      </ul>
      <p v-else class="body">
        Записей нет.
      </p>
    </div>
  </section>
</template>