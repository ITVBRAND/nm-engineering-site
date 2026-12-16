<script setup lang="ts">
import { homeSection } from '~/utils/site-nav'

const cards = [
  { img: 't1.svg', title: 'Головки и блоки<br>цилиндров', text: 'Компоненты для создания и доработки конструкции двигателя. Доступность конкретных изделий требует подтверждения.' },
  { img: 't2.svg', title: 'Коленчатые<br>валы', text: 'Компоненты кривошипно-шатунного механизма для согласованных технических конфигураций.' },
  { img: 't3.svg', title: 'Распределительные<br>валы', text: 'Компоненты газораспределительного механизма под конкретную конструкцию и поставленную задачу.', crop: true },
  { img: 't4.svg', title: 'Комплекты<br>модернизации', text: 'Наборы деталей и технических решений для адаптации существующих двигателей.', crop: true },
] as const
</script>

<template>
  <section class="frame components" id="components">
    <div class="frame__inner components__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Компоненты и модернизация
          </p>
          <h2 class="heading-h2 section-head__title">
            Компоненты и комплекты модернизации двигателей
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Отдельные компоненты для разработки, доработки и модернизации двигателей. Конкретная номенклатура, совместимость и возможность поставки уточняются в техническом запросе.
        </p>
      </div>
      <div class="components__grid">
        <article v-for="card in cards" :key="card.img" class="components-card">
          <div
            class="media components-card__media"
            :class="{ 'components-card__media--crop': 'crop' in card && card.crop }"
          >
            <img
              :src="`/assets/img/${card.img}`"
              alt=""
              width="120"
              height="120"
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            >
          </div>
          <div class="components-card__article">
            <h3 class="heading-h4 components-card__title" v-html="card.title" />
            <p class="body components-card__text">
              {{ card.text }}
            </p>
          </div>
        </article>
      </div>
      <NuxtLink class="btn button btn--primary section-cta" :to="homeSection('contact')">
        Обсудить компоненты
      </NuxtLink>
    </div>
  </section>
</template>