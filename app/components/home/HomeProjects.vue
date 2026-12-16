<script setup lang="ts">
import { homeProjectRows } from '~/utils/home-projects'
import { homeSection } from '~/utils/site-nav'
</script>

<template>
  <section class="frame projects" id="projects">
    <div class="frame__inner projects__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Реализованные проекты
          </p>
          <h2 class="heading-h2 section-head__title">
            Инженерные решения в реальных проектах
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Шесть направлений из инженерной практики: двигатели GM V8 и LS, экспериментальные агрегаты ЗМЗ и ЗИЛ, механические трансмиссии. Состав и результаты каждого кейса требуют подтверждения.
        </p>
      </div>
      <div
        v-for="(row, rowIndex) in homeProjectRows"
        :key="rowIndex"
        class="projects__row"
        :class="{ 'projects__row--flip': rowIndex === 1 }"
      >
        <article v-for="card in row" :key="card.title" class="projects-card">
          <div class="media projects-card__media">
            <img
              :src="card.image"
              :alt="card.alt"
              width="1214"
              height="680"
              loading="lazy"
              decoding="async"
            >
            <span class="corner corner--tl" />
            <span class="corner corner--br" />
          </div>
          <h3 class="heading-h3 projects-card__title">
            {{ card.title }}
          </h3>
          <p class="body projects-card__text">
            {{ card.text }}
          </p>
          <dl class="label projects-card__facts">
            <dt>Объект</dt>
            <dd>{{ card.facts[0] }}</dd>
            <dt>Задача</dt>
            <dd>{{ card.facts[1] }}</dd>
            <dt>Работы</dt>
            <dd>{{ card.facts[2] }}</dd>
            <dt>Эффект</dt>
            <dd>{{ card.facts[3] }}</dd>
          </dl>
        </article>
      </div>
      <NuxtLink class="btn button btn--primary section-cta" :to="homeSection('projects')">
        Смотреть проекты
      </NuxtLink>
    </div>
  </section>
</template>