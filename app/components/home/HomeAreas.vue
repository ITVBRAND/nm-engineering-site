<script setup lang="ts">
import { homeSection } from '~/utils/site-nav'

const areas = [
  { title: 'NM Automotive', text: 'Автомобильные двигатели и специальные проекты' },
  { title: 'NM Marine', text: 'Судовые двигатели и силовые агрегаты' },
  { title: 'NM Aviation', text: 'Авиационные и экранопланные платформы' },
  { title: 'NM Industrial', text: 'Промышленные силовые установки' },
  { title: 'NM Components', text: 'Компоненты и модернизация' },
] as const
</script>

<template>
  <section class="frame areas">
    <div class="frame__inner areas__grid">
      <NuxtLink
        v-for="area in areas"
        :key="area.title"
        class="areas-card"
        :to="homeSection('products')"
      >
        <span class="areas-card__mark" />
        <h2 class="heading-h4 areas-card__title">
          {{ area.title }}
        </h2>
        <p class="body areas-card__text">
          {{ area.text }}
        </p>
      </NuxtLink>
    </div>
  </section>
</template>