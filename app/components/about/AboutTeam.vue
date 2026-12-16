<script setup lang="ts">
import { aboutTeamMembers } from '~/utils/about-content'
</script>

<template>
  <section class="frame about-team">
    <div class="frame__inner about-team__inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="label eyebrow">
            Команда
          </p>
          <h2 class="heading-h2 section-head__title">
            Люди, которые создают инженерные решения
          </h2>
        </div>
        <p class="body section-head__summary">
          <span class="label section-head__arrow">→</span>
          Специалисты по разработке, производству и испытаниям силовых агрегатов.
        </p>
      </div>
      <div class="about-team__grid">
        <article v-for="person in aboutTeamMembers" :key="person.name" class="about-team-card">
          <div class="about-team-card__photo">
            <img :src="`/assets/img/${person.photo}`" :alt="person.name" width="400" height="400" loading="lazy" decoding="async">
          </div>
          <h3 class="heading-h4 about-team-card__name">
            {{ person.name }}
          </h3>
          <p class="body about-team-card__role">
            {{ person.role }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>