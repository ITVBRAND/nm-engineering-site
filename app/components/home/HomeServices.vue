<script setup lang="ts">
import { homeSection } from '~/utils/site-nav'

const cards = [
  { img: 's1.svg', title: 'Исследование технической задачи', text: 'Анализ исходной конструкции, требований, ограничений и возможных подходов к решению.' },
  { img: 's2.svg', title: 'Проектирование и адаптация', text: 'Разрабатываем конструкцию, подбираем компоненты и определяем техническую конфигурацию.' },
  { img: 's3.svg', title: 'Опытный образец', text: 'Реализуем решение в физическом изделии и проверяем его собираемость и работоспособность.' },
  { img: 's4.svg', title: 'Испытания и доводка', text: 'Измеряем характеристики, анализируем результаты и при необходимости корректируем конструкцию.' },
] as const
</script>

<template>
  <section class="frame services" id="rnd">
    <div class="frame__inner services__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            НИОКР и разработка под заказ
          </p>
          <h2 class="heading-h2 section-head__title">
            Двигатели, силовые установки и комплекты модернизации
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Разрабатываем технические решения для различных условий эксплуатации. Конфигурация изделия определяется требованиями к мощности, нагрузке, компоновке и интеграции в оборудование заказчика.
        </p>
      </div>
      <div class="services__grid">
        <article v-for="card in cards" :key="card.img" class="services-card">
          <div class="services-card__wrap">
            <div class="media services-card__media">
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
          </div>
          <div class="services-card__article">
            <h3 class="heading-h4 services-card__title">
              {{ card.title }}
            </h3>
            <p class="body services-card__text">
              {{ card.text }}
            </p>
          </div>
        </article>
      </div>
      <NuxtLink class="btn button btn--primary section-cta" :to="homeSection('contact')">
        Обсудить разработку
      </NuxtLink>
    </div>
  </section>
</template>