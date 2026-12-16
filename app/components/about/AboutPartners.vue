<template>
  <section class="frame about-partners">
    <div class="frame__inner about-partners__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Сотрудничество
          </p>
          <h2 class="heading-h2 section-head__title">
            Партнёры и клиенты
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Логотипы будут размещены после согласования списка компаний.
        </p>
      </div>
      <div class="about-partners__grid">
        <p v-for="n in 5" :key="n" class="label about-partners__cell">
          Логотип {{ String(n).padStart(2, '0') }}
        </p>
      </div>
    </div>
  </section>
</template>