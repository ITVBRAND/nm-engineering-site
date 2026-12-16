<script setup lang="ts">
import { homeSection, siteRoutes } from '~/utils/site-nav'
</script>

<template>
  <footer class="frame footer">
    <div class="frame__inner footer-main">
      <div class="footer-brand">
        <NuxtLink class="footer-logo" :to="siteRoutes.home" aria-label="NM Engineering — на главную">
          <img src="/assets/img/footer-symbol.svg" alt="" width="33" height="33">
          <img src="/assets/img/footer-wordmark.svg" alt="NM Engineering" width="88" height="28">
        </NuxtLink>
        <p class="body footer-brand__text">
          Двигатели, силовые агрегаты, компоненты и инженерные разработки для транспортных и промышленных задач.
        </p>
      </div>
      <nav class="footer-nav">
        <p class="label footer-nav__label">
          Навигация
        </p>
        <NuxtLink class="heading-h3 footer-nav__link" :to="homeSection('products')">
          Двигатели
        </NuxtLink>
        <NuxtLink class="heading-h3 footer-nav__link" :to="homeSection('components')">
          Компоненты
        </NuxtLink>
        <NuxtLink class="heading-h3 footer-nav__link" :to="homeSection('rnd')">
          НИОКР
        </NuxtLink>
        <NuxtLink class="heading-h3 footer-nav__link" :to="homeSection('projects')">
          Проекты
        </NuxtLink>
        <NuxtLink class="heading-h3 footer-nav__link" :to="siteRoutes.about">
          О компании
        </NuxtLink>
        <NuxtLink class="heading-h3 footer-nav__link" :to="siteRoutes.news">
          Инженерный журнал
        </NuxtLink>
      </nav>
      <div class="footer-contacts">
        <div class="footer-contacts__group">
          <div class="footer-contacts__item">
            <p class="label footer-contacts__label">
              Контакты
            </p>
            <a class="contact footer-contacts__value" href="mailto:info@nm-engineering.tech">INFO@NM-ENGINEERING.TECH</a>
          </div>
          <div class="footer-contacts__item">
            <p class="label footer-contacts__label">
              Телефон
            </p>
            <a class="contact footer-contacts__value" href="tel:+79999999999">+7 999 999-99-99</a>
          </div>
          <div class="footer-contacts__item">
            <p class="label footer-contacts__label">
              Адрес
            </p>
            <p class="contact footer-contacts__value">
              Г. Москва, ул. Московская, 132
            </p>
          </div>
        </div>
        <div class="footer-socials">
          <a class="footer-socials__link" href="#" aria-label="Telegram"><img src="/assets/img/social-telegram.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true"></a>
          <a class="footer-socials__link" href="#" aria-label="VK"><img src="/assets/img/social-vk.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true"></a>
          <a class="footer-socials__link" href="#" aria-label="WhatsApp"><img src="/assets/img/social-whatsapp.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true"></a>
        </div>
      </div>
    </div>
    <div class="footer-legal">
      <div class="frame__inner footer-legal__inner">
        <p class="label footer-legal__copy">
          © NM Engineering 2026
        </p>
        <a class="label footer-legal__agency" href="#">
          <img src="/assets/img/agency.svg" alt="" width="120" height="16" decoding="async" aria-hidden="true">
          Сайт разработан агентством «V-Brand»
        </a>
        <a class="label footer-legal__policy" href="#">Политика обработки персональных данных</a>
      </div>
    </div>
  </footer>
</template>