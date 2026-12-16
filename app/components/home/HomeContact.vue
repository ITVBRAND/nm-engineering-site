<script setup lang="ts">
import type { TechnicalRequestArea } from '~/types/forms'

type HomeContactProps = {
  idPrefix?: string
  /** Заголовок блока формы (одинаковый сейчас на всех страницах). */
  formHeading?: string
}

const props = withDefaults(defineProps<HomeContactProps>(), {
  idPrefix: 'contact-',
  formHeading: 'Технический запрос // NM Engineering',
})

const route = useRoute()
const { submit, pending, error, success } = useTechnicalRequestSubmit()

const form = reactive({
  name: '',
  contact: '',
  area: '' as '' | TechnicalRequestArea,
  task: '',
  consent: false,
})

function fieldId(suffix: string): string {
  return `${props.idPrefix}${suffix}`
}

async function onSubmit(event: Event) {
  event.preventDefault()

  if (!form.consent || !form.area) {
    error.value = 'Подтвердите согласие и выберите направление.'
    return
  }

  const result = await submit({
    name: form.name,
    contact: form.contact,
    area: form.area,
    task: form.task,
    consent: true,
    sourcePage: route.fullPath,
  })

  if (result.ok) {
    form.name = ''
    form.contact = ''
    form.area = ''
    form.task = ''
    form.consent = false
  }
}
</script>

<template>
  <section class="frame contact" id="contact">
    <div class="contact__layout">
      <div class="contact__info">
        <div class="contact__copy">
          <p class="label eyebrow">
            Контакты
          </p>
          <h2 class="heading-h2 contact__title">
            Обсудите задачу напрямую с инженерами
          </h2>
          <p class="body contact__lead">
            У нас нет менеджеров по продажам: после отправки запроса с вами свяжется инженер. Опишите задачу и условия применения, чтобы предметно обсудить решение.
          </p>
        </div>
        <div class="contact__methods">
          <div>
            <p class="label contact__label">
              Почта:
            </p>
            <a class="contact contact__value" href="mailto:info@nm-engineering.tech">INFO@NM-ENGINEERING.TECH</a>
          </div>
          <div>
            <p class="label contact__label">
              Телефон:
            </p>
            <a class="contact contact__value" href="tel:+79999999999">+7 999 999-99-99</a>
          </div>
        </div>
      </div>
      <form class="contact__form" method="post" novalidate @submit="onSubmit">
        <h3 class="heading-h3 contact__heading">
          {{ formHeading }}
        </h3>

        <p
          v-if="success"
          class="body"
          role="status"
          style="margin-bottom: 1rem; color: var(--clr-text-primary);"
        >
          {{ success }}
        </p>
        <p
          v-else-if="error"
          class="body"
          role="alert"
          style="margin-bottom: 1rem; color: var(--clr-brand-red, #f00);"
        >
          {{ error }}
        </p>

        <div class="contact__fields">
          <label class="sr-only" :for="fieldId('name')">Имя и название компании</label>
          <input
            :id="fieldId('name')"
            v-model="form.name"
            class="label contact__field"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="01 // Имя и название компании"
            required
            :disabled="pending"
          >
          <label class="sr-only" :for="fieldId('reach')">Телефон, email или Telegram для связи</label>
          <input
            :id="fieldId('reach')"
            v-model="form.contact"
            class="label contact__field"
            type="text"
            name="contact"
            autocomplete="email"
            placeholder="02 // Телефон, email или telegram для связи"
            required
            :disabled="pending"
          >
          <label class="sr-only" :for="fieldId('area')">Направление</label>
          <select
            :id="fieldId('area')"
            v-model="form.area"
            class="label contact__field contact__select"
            name="area"
            required
            :disabled="pending"
          >
            <option disabled value="">
              03 // Выберите направление
            </option>
            <option value="automotive">
              NM Automotive
            </option>
            <option value="marine">
              NM Marine
            </option>
            <option value="aviation">
              NM Aviation
            </option>
            <option value="industrial">
              NM Industrial
            </option>
            <option value="components">
              NM Components
            </option>
          </select>
          <label class="sr-only" :for="fieldId('task')">Описание технической задачи</label>
          <textarea
            :id="fieldId('task')"
            v-model="form.task"
            class="label contact__area"
            name="task"
            placeholder="04 // Описание технической задачи"
            required
            :disabled="pending"
          />
        </div>
        <label class="label contact__consent" :for="fieldId('consent')">
          <input
            :id="fieldId('consent')"
            v-model="form.consent"
            type="checkbox"
            name="consent"
            required
            :disabled="pending"
          >
          Отправляя запрос, вы соглашаетесь на обработку персональных данных.
        </label>
        <button class="btn button btn--primary btn--block" type="submit" :disabled="pending">
          {{ pending ? 'Отправка…' : 'Отправить запрос' }}
        </button>
      </form>
    </div>
  </section>
</template>