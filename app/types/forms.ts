/** Формы, отправляемые на сервер Nuxt → WordPress (Fluent Forms). */

export type TechnicalRequestArea =
  | 'automotive'
  | 'marine'
  | 'aviation'
  | 'industrial'
  | 'components'

export type TechnicalRequestPayload = {
  name: string
  contact: string
  area: TechnicalRequestArea
  task: string
  consent: true
  /** Страница-источник (для аналитики в WP). */
  sourcePage?: string
}

export type FormSubmitResponse =
  | { ok: true, message: string }
  | { ok: false, message: string, fieldErrors?: Record<string, string> }