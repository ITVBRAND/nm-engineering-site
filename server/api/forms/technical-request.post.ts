import type { TechnicalRequestArea, TechnicalRequestPayload } from '~/types/forms'

const AREAS: TechnicalRequestArea[] = [
  'automotive',
  'marine',
  'aviation',
  'industrial',
  'components',
]

function isArea(value: unknown): value is TechnicalRequestArea {
  return typeof value === 'string' && (AREAS as string[]).includes(value)
}

function parsePayload(body: unknown): TechnicalRequestPayload | null {
  if (!body || typeof body !== 'object') {
    return null
  }

  const raw = body as Record<string, unknown>
  if (raw.consent !== true) {
    return null
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const contact = typeof raw.contact === 'string' ? raw.contact.trim() : ''
  const task = typeof raw.task === 'string' ? raw.task.trim() : ''
  const sourcePage = typeof raw.sourcePage === 'string' ? raw.sourcePage : undefined

  if (!name || !contact || !task || !isArea(raw.area)) {
    return null
  }

  return {
    name,
    contact,
    area: raw.area,
    task,
    consent: true,
    sourcePage,
  }
}

export default defineEventHandler(async (event) => {
  const payload = parsePayload(await readBody(event))

  if (!payload) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Заполните все обязательные поля.',
    })
  }

  const { formId, fields, secret } = getTechnicalFluentConfig()

  if (!formId || !secret) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'Отправка форм не настроена на сервере (NUXT_FF_TECHNICAL_FORM_ID / NUXT_FORM_SUBMIT_SECRET).',
    })
  }

  const config = useRuntimeConfig()
  const wpOrigin = String(config.public.wpOrigin || '').replace(/\/$/, '')

  try {
    await $fetch(`${wpOrigin}/wp-json/nm/v1/forms/submit`, {
      method: 'POST',
      headers: {
        'X-NM-Form-Secret': secret,
        'Content-Type': 'application/json',
      },
      body: {
        form_id: formId,
        data: mapTechnicalRequestToFluent(payload, fields),
      },
    })

    return {
      ok: true,
      message: 'Запрос отправлен. Инженер свяжется с вами по указанным контактам.',
    } satisfies import('~/types/forms').FormSubmitResponse
  } catch (error: unknown) {
    const fetchError = error as {
      statusCode?: number
      data?: { message?: string, errors?: Record<string, string[]> }
    }

    if (fetchError.statusCode === 422) {
      const fieldErrors: Record<string, string> = {}
      const wpErrors = fetchError.data?.errors
      if (wpErrors) {
        for (const [key, messages] of Object.entries(wpErrors)) {
          fieldErrors[key] = Array.isArray(messages) ? messages.join(' ') : String(messages)
        }
      }

      throw createError({
        statusCode: 422,
        statusMessage: fetchError.data?.message || 'Проверьте поля формы.',
        data: { fieldErrors },
      })
    }

    if (fetchError.statusCode === 503) {
      throw createError({
        statusCode: 503,
        statusMessage: 'На сайте не установлен Fluent Forms. Добавьте плагин в WordPress.',
      })
    }

    throw createError({
      statusCode: 502,
      statusMessage: 'Не удалось отправить запрос. Попробуйте позже или напишите на почту.',
    })
  }
})