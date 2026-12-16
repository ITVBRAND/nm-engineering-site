<script setup lang="ts">
import { aboutPrinciples } from '~/utils/about-content'
</script>

<template>
  <section class="frame about-principles">
    <div class="frame__inner about-principles__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Подход
          </p>
          <h2 class="heading-h2 section-head__title">
            Принципы нашей работы
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Основа инженерной практики — последовательное решение задачи.
        </p>
      </div>
      <div class="about-principles__grid">
        <article v-for="item in aboutPrinciples" :key="item.title" class="about-principle">
          <p class="heading-h2 about-principle__index">
            {{ item.index }}
          </p>
          <h3 class="heading-h4 about-principle__title">
            {{ item.title }}
          </h3>
          <p class="body about-principle__text">
            {{ item.text }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>