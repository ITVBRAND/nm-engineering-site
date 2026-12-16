<script setup lang="ts">
const cards = [
  { img: 'a1.webp', title: 'Конструкции и<br>механические узлы', text: 'Исследование конструкции, геометрии и взаимодействия механических узлов.' },
  { img: 'a2.webp', title: 'Сборка опытных<br>образцов', text: 'Практическая сборка и проверка работоспособности опытной конструкции.' },
  { img: 'a3.webp', title: 'Испытания<br>и измерения', text: 'Анализ поведения агрегата под нагрузкой и результатов измерений.' },
] as const
</script>

<template>
  <section class="frame production" id="production">
    <div class="frame__inner">
      <div class="production__intro">
        <div class="production__intro-inner">
          <p class="label eyebrow">
            Производство и испытания
          </p>
          <h2 class="heading-h2 production__title">
            Практическая реализация и испытания
          </h2>
          <p class="body production__lead">
            Конструкция проверяется не только расчётами. Сборка, испытания и измерения позволяют оценить работу агрегата, выявить ограничения и определить дальнейшие технические решения.
          </p>
        </div>
      </div>
      <div class="production__grid">
        <article v-for="card in cards" :key="card.img" class="production-card">
          <div class="production-card__icon">
            <img
              :src="`/assets/img/${card.img}`"
              alt=""
              width="231"
              height="231"
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            >
          </div>
          <h3 class="heading-h3 production-card__title" v-html="card.title" />
          <p class="body production-card__text">
            {{ card.text }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>