<script setup lang="ts">
import { homeSection, siteRoutes } from '~/utils/site-nav'

const route = useRoute()

const isAboutPage = computed(() => route.path === siteRoutes.about)
const isNewsPage = computed(() => route.path === siteRoutes.news || route.path.startsWith(`${siteRoutes.news}/`))

const contactTarget = computed(() => {
  if (isAboutPage.value) {
    return { path: siteRoutes.about, hash: '#contact' }
  }
  if (isNewsPage.value) {
    return { path: route.path, hash: '#contact' }
  }
  return homeSection('contact')
})
</script>

<template>
  <header class="header">
    <NuxtLink :to="siteRoutes.home" class="header-logo" aria-label="NM Engineering — на главную">
      <LayoutHeaderLogo />
    </NuxtLink>
    <nav class="header-nav" aria-label="Основная навигация">
      <NuxtLink :to="homeSection('products')" class="label header-nav__link">
        Продукция
      </NuxtLink>
      <NuxtLink :to="homeSection('rnd')" class="label header-nav__link">
        НИОКР
      </NuxtLink>
      <NuxtLink :to="homeSection('projects')" class="label header-nav__link">
        Проекты
      </NuxtLink>
      <NuxtLink
        :to="siteRoutes.about"
        class="label header-nav__link"
        :class="{ 'header-nav__link--current': isAboutPage }"
        :aria-current="isAboutPage ? 'page' : undefined"
      >
        О компании
      </NuxtLink>
      <NuxtLink
        :to="siteRoutes.news"
        class="label header-nav__link"
        :class="{ 'header-nav__link--current': isNewsPage }"
        :aria-current="isNewsPage ? 'page' : undefined"
      >
        Журнал
      </NuxtLink>
      <NuxtLink :to="homeSection('contact')" class="label header-nav__link">
        Контакты
      </NuxtLink>
    </nav>
    <div class="header-actions">
      <NuxtLink class="btn button btn--primary header-btn" :to="contactTarget">
        Обсудить задачу
      </NuxtLink>
    </div>
    <button
      class="button header-burger__btn"
      type="button"
      aria-expanded="false"
      aria-controls="header-menu"
      aria-label="Открыть меню"
    >
      Меню
    </button>
  </header>

  <nav class="header-menu" id="header-menu" aria-label="Мобильное меню">
    <NuxtLink class="heading-h4 header-menu__link" :to="homeSection('products')">
      Продукция
    </NuxtLink>
    <NuxtLink class="heading-h4 header-menu__link" :to="homeSection('rnd')">
      НИОКР
    </NuxtLink>
    <NuxtLink class="heading-h4 header-menu__link" :to="homeSection('projects')">
      Проекты
    </NuxtLink>
    <NuxtLink class="heading-h4 header-menu__link" :to="siteRoutes.about">
      О компании
    </NuxtLink>
    <NuxtLink class="heading-h4 header-menu__link" :to="siteRoutes.news">
      Журнал
    </NuxtLink>
    <NuxtLink class="heading-h4 header-menu__link" :to="contactTarget">
      Контакты
    </NuxtLink>
    <NuxtLink class="btn button btn--primary header-menu__btn" :to="contactTarget">
      Обсудить задачу
    </NuxtLink>
    <div class="header-menu__contacts">
      <div>
        <p class="label header-menu__label">
          Контакты
        </p>
        <a class="contact header-menu__value" href="mailto:info@nm-engineering.tech">
          INFO@NM-ENGINEERING.TECH
        </a>
      </div>
      <div>
        <p class="label header-menu__label">
          Телефон
        </p>
        <a class="contact header-menu__value" href="tel:+79999999999">
          +7 999 999-99-99
        </a>
      </div>
      <div>
        <p class="label header-menu__label">
          Адрес
        </p>
        <p class="contact header-menu__value">
          Г. МОСКВА, УЛ. МОСКОВСКАЯ, 132
        </p>
      </div>
      <div class="header-menu__socials">
        <a class="header-menu__social" href="#" aria-label="Telegram">
          <img src="/assets/img/social-telegram.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true">
        </a>
        <a class="header-menu__social" href="#" aria-label="VK">
          <img src="/assets/img/social-vk.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true">
        </a>
        <a class="header-menu__social" href="#" aria-label="WhatsApp">
          <img src="/assets/img/social-whatsapp.svg" alt="" width="24" height="24" decoding="async" aria-hidden="true">
        </a>
      </div>
    </div>
  </nav>
</template>