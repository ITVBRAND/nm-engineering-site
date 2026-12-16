<script setup lang="ts">
const steps = [
  { name: 'Техническая задача', text: 'Определяем назначение изделия, требования к характеристикам, режимам работы и условиям эксплуатации.' },
  { name: 'Инженерное решение', text: 'Разрабатываем конструкцию, подбираем компоненты и определяем техническую конфигурацию.' },
  { name: 'Опытный образец', text: 'Реализуем решение в физическом изделии и проверяем его собираемость и работоспособность.' },
  { name: 'Испытания и доводка', text: 'Измеряем характеристики, анализируем результаты, при необходимости корректируем конструкцию.' },
  { name: 'Подготовка к повторному выпуску', text: 'Фиксируем конфигурацию и технические требования, необходимые для воспроизводимого изготовления.' },
] as const
</script>

<template>
  <section class="frame process" id="process" data-process>
    <div class="process__track" data-process-track>
      <div class="frame__inner process__pin">
        <div class="process__intro">
          <div class="process__intro-inner">
            <p class="label eyebrow">
              НИОКР и разработка под заказ
            </p>
            <h2 class="heading-h2 process__title">
              От технической задачи до работающего изделия
            </h2>
            <p class="body process__lead">
              Мы рассматриваем разработку не только как создание конструкции или комплекта чертежей. Важно, чтобы решение можно было изготовить, собрать, проверить и воспроизвести с заданными характеристиками. Поэтому при разработке учитываем требования к изготовлению, сборке, испытаниям и дальнейшему выпуску изделия.
            </p>
          </div>
        </div>
        <div class="process__board">
          <div class="process__scroll" data-process-scroll tabindex="0" aria-label="Этапы разработки">
            <article
              v-for="(step, index) in steps"
              :key="step.name"
              class="process__panel"
              :class="{ 'is-active': index === 0 }"
            >
              <div class="process__step" :class="{ 'is-active': index === 0 }">
                <span class="label process__index">//{{ index + 1 }}</span>
                <span class="heading-h3 process__name">{{ step.name }}</span>
              </div>
              <div class="process__panel-bar" aria-hidden="true">
                <span class="process__panel-fill" />
              </div>
              <p class="body process__text" :class="{ 'is-active': index === 0 }">
                {{ step.text }}
              </p>
            </article>
          </div>
          <div class="process__bar">
            <span class="process__fill" />
          </div>
          <div class="process__hits">
            <button
              v-for="(_, index) in steps"
              :key="index"
              class="process__hit"
              type="button"
              :aria-label="`Этап ${index + 1}`"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>