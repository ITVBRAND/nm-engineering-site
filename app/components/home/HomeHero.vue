<script setup lang="ts">
import { homeSection } from '~/utils/site-nav'
</script>

<template>
  <section class="frame hero">
    <div class="hero__layout">
      <img
        class="hero__mark"
        src="/assets/img/hero-mark.svg"
        alt=""
        width="495"
        height="495"
        decoding="async"
        aria-hidden="true"
      >
      <div class="hero__intro">
        <div class="hero__copy">
          <div class="hero__title-wrap">
            <h1 class="heading-h1 hero__title">
              Разрабатываем и производим двигатели и силовые агрегаты
            </h1>
          </div>
          <p class="body hero__text">
            Для автомобилей, судов, авиационных платформ и промышленного оборудования. Разрабатываем и адаптируем двигатели, компоненты и технические решения под задачи заказчика.
          </p>
        </div>
        <div class="hero__actions">
          <NuxtLink class="btn button btn--primary" :to="homeSection('products')">
            Смотреть продукцию
          </NuxtLink>
          <NuxtLink class="btn button btn--secondary" :to="homeSection('contact')">
            Обсудить задачу
          </NuxtLink>
        </div>
      </div>
      <div class="hero__center" />
      <div class="hero__highlights">
        <div class="hero__list">
          <div class="hero__point">
            <p class="label hero__index">
              01 //
            </p>
            <p class="body">
              Двигатели и силовые агрегаты
            </p>
          </div>
          <div class="hero__point">
            <p class="label hero__index">
              02 //
            </p>
            <p class="body">
              Компоненты и модернизация
            </p>
          </div>
          <div class="hero__point">
            <p class="label hero__index">
              03 //
            </p>
            <p class="body">
              Инженерная разработка и испытания
            </p>
          </div>
        </div>
        <div class="media hero__preview">
          <img
            src="/assets/img/about-hero.png"
            alt="Силовой агрегат на производственной площадке"
            width="1232"
            height="420"
            fetchpriority="high"
            decoding="async"
          >
          <img
            class="hero__play"
            src="/assets/img/play.svg"
            alt=""
            width="48"
            height="48"
            decoding="async"
            aria-hidden="true"
          >
        </div>
      </div>
    </div>
  </section>
</template>