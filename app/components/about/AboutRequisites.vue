<script setup lang="ts">
import { aboutRequisiteFields } from '~/utils/about-content'
</script>

<template>
  <section class="frame about-requisites">
    <div class="frame__inner about-requisites__inner">
      <div class="about-requisites__layout">
        <div class="about-requisites__intro">
          <p class="label eyebrow">
            Реквизиты
          </p>
          <h2 class="heading-h2 about-requisites__title">
            Информация о компании
          </h2>
          <p class="body about-requisites__lead">
            Юридические и банковские реквизиты для оформления договоров и сотрудничества.
          </p>
          <button class="btn button btn--secondary about-requisites__btn" type="button">
            Скачать карточку предприятия
          </button>
        </div>
        <dl class="about-requisites__list">
          <div v-for="field in aboutRequisiteFields" :key="field" class="about-requisites__row">
            <dt class="label about-requisites__field">
              {{ field }}
            </dt>
            <dd class="body about-requisites__value">
              —
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>