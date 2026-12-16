<script setup lang="ts">
import { aboutDocuments } from '~/utils/about-content'
</script>

<template>
  <section class="frame about-documents">
    <div class="frame__inner about-documents__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Документация
          </p>
          <h2 class="heading-h2 section-head__title">
            Документальное подтверждение компетенций
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Примеры категорий документов. Файлы предоставляются заказчиком.
        </p>
      </div>
      <div class="about-documents__grid">
        <article v-for="doc in aboutDocuments" :key="doc.title" class="about-doc-card">
          <img class="about-doc-card__icon" src="/assets/img/file.svg" alt="" aria-hidden="true">
          <div class="about-doc-card__body">
            <h3 class="heading-h4 about-doc-card__title">
              {{ doc.title }}
            </h3>
            <p class="body about-doc-card__text">
              {{ doc.text }}
            </p>
          </div>
          <button class="btn button btn--secondary about-doc-card__btn" type="button">
            Смотреть документ
          </button>
        </article>
      </div>
    </div>
  </section>
</template>