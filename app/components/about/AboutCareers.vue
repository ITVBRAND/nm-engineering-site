<script setup lang="ts">
import { aboutVacancies } from '~/utils/about-content'

const openIndex = ref(0)

function toggleVacancy(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="frame about-careers">
    <div class="frame__inner about-careers__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Карьера
          </p>
          <h2 class="heading-h2 section-head__title">
            Создавайте инженерные решения вместе с нами
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Иллюстративные вакансии. Актуальный список уточняется у компании.
        </p>
      </div>
      <div class="about-careers__layout">
        <div class="about-careers__intro">
          <div class="media about-careers__media">
            <img src="/assets/img/about-careers.png" alt="Деталь силового агрегата" width="1232" height="680" loading="lazy" decoding="async">
            <span class="corner corner--tl" />
            <span class="corner corner--br" />
          </div>
          <h3 class="heading-h3 about-careers__pitch-title">
            Не нашли подходящую вакансию?
          </h3>
          <p class="body about-careers__pitch-text">
            Расскажите о своём опыте и интересующих задачах.
          </p>
          <a class="btn button btn--primary" href="mailto:info@nm-engineering.tech">
            Отправить резюме
          </a>
        </div>
        <div class="about-careers__vacancies" data-about-vacancies>
          <div class="about-careers__vacancies-head">
            <h3 class="heading-h3 about-careers__vacancies-title">
              Открытые вакансии
            </h3>
            <p class="label about-careers__vacancies-count">
              [ 03 / пример ]
            </p>
          </div>
          <article
            v-for="(vacancy, index) in aboutVacancies"
            :key="vacancy.title"
            class="about-vacancy"
            :class="{ 'is-open': openIndex === index }"
          >
            <button
              class="about-vacancy__toggle"
              type="button"
              :aria-expanded="openIndex === index"
              @click="toggleVacancy(index)"
            >
              <span class="about-vacancy__head">
                <span class="label about-vacancy__category">{{ vacancy.category }}</span>
                <span class="heading-h3 about-vacancy__title">{{ vacancy.title }}</span>
              </span>
              <img class="about-vacancy__icon about-vacancy__icon--plus" src="/assets/img/plus_black.svg" alt="">
              <span class="label about-vacancy__icon about-vacancy__icon--minus" aria-hidden="true">[ − ]</span>
            </button>
            <div class="about-vacancy__panel">
              <p class="body about-vacancy__text">
                {{ vacancy.text }}
              </p>
              <p class="heading-h4 about-vacancy__tasks-title">
                Основные задачи
              </p>
              <div class="body about-vacancy__tasks">
                <p v-for="task in vacancy.tasks" :key="task">
                  {{ task }}
                </p>
              </div>
              <a class="btn button btn--primary btn--block" href="mailto:info@nm-engineering.tech">
                Откликнуться
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>