<script setup lang="ts">
import { siteRoutes } from '~/utils/site-nav'

const team = [
  { photo: 'team1.webp', name: 'Александр', role: 'Основатель', alt: 'Александр, основатель' },
  { photo: 'team2.webp', name: 'Дмитрий', role: 'Главный инженер', alt: 'Дмитрий, главный инженер' },
  { photo: 'team3.webp', name: 'Михаил', role: 'Инженер-испытатель', alt: 'Михаил, инженер-испытатель' },
  { photo: 'team4.webp', name: 'Андрей', role: 'Инженер-конструктор', alt: 'Андрей, инженер-конструктор' },
  { photo: 'team5.webp', name: 'Сергей', role: 'Инженер по ДВС', alt: 'Сергей, инженер по ДВС' },
  { photo: 'team6.webp', name: 'Павел', role: 'Инженер-технолог', alt: 'Павел, инженер-технолог' },
] as const

const approachItems = [
  'Определить требования',
  'Найти работоспособное решение',
  'Реализовать его в конструкции',
  'Проверить результат',
] as const
</script>

<template>
  <section class="frame team" id="team">
    <div class="frame__inner team__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            О компании
          </p>
          <h2 class="heading-h2 section-head__title">
            Инженеры, которые ведут задачу
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Конструкторы, испытатели и технологи, которые ведут разработку от постановки задачи до проверки результата.
        </p>
      </div>
      <div class="team__grid">
        <article v-for="person in team" :key="person.name" class="team-card">
          <div class="team-card__photo">
            <img
              :src="`/assets/img/${person.photo}`"
              :alt="person.alt"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
            >
          </div>
          <h3 class="heading-h4 team-card__name">
            {{ person.name }}
          </h3>
          <p class="body team-card__role">
            {{ person.role }}
          </p>
        </article>
      </div>
      <div class="team-approach">
        <div class="team-approach__intro">
          <p class="label team-approach__label">
            Инженерный подход
          </p>
          <h3 class="heading-h3 team-approach__title">
            От технической задачи к результату
          </h3>
          <p class="body team-approach__lead">
            Мы ориентируемся на конкретную техническую задачу, для решения которой необходимо:
          </p>
        </div>
        <div>
          <div class="team-approach__list">
            <p v-for="(item, index) in approachItems" :key="item" class="team-approach__item">
              <span class="label team-approach__index">[ {{ String(index + 1).padStart(2, '0') }} ]</span>
              <span class="heading-h4">{{ item }}</span>
            </p>
          </div>
          <p class="body team-approach__note">
            В основе подхода — измерения, экспериментальная работа и понимание того, как механизм ведёт себя в реальных условиях эксплуатации.
          </p>
        </div>
      </div>
      <NuxtLink class="btn button btn--primary section-cta" :to="siteRoutes.about">
        О компании
      </NuxtLink>
    </div>
  </section>
</template>