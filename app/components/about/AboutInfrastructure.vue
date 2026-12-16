<script setup lang="ts">
import { aboutInfrastructureItems } from '~/utils/about-content'
</script>

<template>
  <section class="frame about-infrastructure">
    <div class="frame__inner about-infrastructure__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Инфраструктура
          </p>
          <h2 class="heading-h2 section-head__title">
            Ресурсы для реализации инженерных задач
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          От разработки конструкции до проверки её работоспособности.
        </p>
      </div>
      <div class="about-infrastructure__layout">
        <div class="media about-infrastructure__media">
          <img src="/assets/img/about-infrastructure.png" alt="Производственная площадка" width="1232" height="680" loading="lazy" decoding="async">
          <span class="corner corner--tl" />
          <span class="corner corner--br" />
        </div>
        <div class="about-infrastructure__list">
          <article v-for="item in aboutInfrastructureItems" :key="item.title" class="about-infrastructure__item">
            <p class="label about-infrastructure__item-index">
              {{ item.index }}
            </p>
            <h3 class="heading-h4 about-infrastructure__item-title">
              {{ item.title }}
            </h3>
            <p class="body about-infrastructure__item-text">
              {{ item.text }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>