<script setup lang="ts">
import { homeProductCards } from '~/utils/home-products'
import { homeSection } from '~/utils/site-nav'
</script>

<template>
  <section class="frame products" id="products" data-products-scroll>
    <div class="products__track frame__inner" data-products-track>
      <div class="products__head">
        <div class="section-head">
          <div class="section-head__main">
            <p class="label eyebrow">
              Продукты и технические решения
            </p>
            <h2 class="heading-h2 section-head__title">
              Двигатели, силовые агрегаты и компоненты
            </h2>
          </div>
          <p class="body section-head__summary">
            <span class="label section-head__arrow">→</span>
            Пять направлений для транспортных и промышленных задач: от автомобильных и судовых двигателей до отдельных компонентов и технических решений.
          </p>
        </div>
      </div>
      <div class="products__body">
        <div class="products__stack" data-products-stack>
          <article
            v-for="(card, index) in homeProductCards"
            :key="card.kicker"
            class="products-card"
            data-products-card
            :style="{ '--card-index': index + 1 }"
          >
            <div class="products-card__copy">
              <div class="products-card__features">
                <p class="label products-card__kicker">
                  {{ card.kicker }}
                </p>
                <h3 class="heading-h3 products-card__title">
                  {{ card.title }}
                </h3>
                <p class="body products-card__text">
                  {{ card.text }}
                </p>
                <p v-for="feature in card.features" :key="feature" class="label products-card__feature">
                  <span>//</span> {{ feature }}
                </p>
              </div>
              <NuxtLink class="btn button btn--primary btn--block" :to="homeSection('contact')">
                {{ card.cta }}
              </NuxtLink>
            </div>
            <div class="media products-card__media">
              <img
                :src="card.image"
                :alt="card.imageAlt"
                width="1530"
                height="1464"
                loading="lazy"
                decoding="async"
              >
              <span class="corner corner--tl" />
              <span class="corner corner--br" />
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>