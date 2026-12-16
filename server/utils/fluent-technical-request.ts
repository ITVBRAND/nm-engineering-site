import type { TechnicalRequestArea, TechnicalRequestPayload } from '~/types/forms'

type FluentFieldMap = {
  name: string
  contact: string
  area: string
  task: string
  sourcePage: string
}

export function getTechnicalFluentConfig(): {
  formId: number
  fields: FluentFieldMap
  secret: string
} {
  const config = useRuntimeConfig()

  const formId = Number(config.ffTechnicalFormId || 0)
  const secret = String(config.formSubmitSecret || '')

  const fields: FluentFieldMap = {
    name: String(config.ffTechnicalFieldName || 'input_text'),
    contact: String(config.ffTechnicalFieldContact || 'input_text_1'),
    area: String(config.ffTechnicalFieldArea || 'dropdown'),
    task: String(config.ffTechnicalFieldTask || 'message'),
    sourcePage: String(config.ffTechnicalFieldSource || 'input_text_2'),
  }

  return { formId, fields, secret }
}

const areaLabels: Record<TechnicalRequestArea, string> = {
  automotive: 'NM Automotive',
  marine: 'NM Marine',
  aviation: 'NM Aviation',
  industrial: 'NM Industrial',
  components: 'NM Components',
}

export function mapTechnicalRequestToFluent(
  payload: TechnicalRequestPayload,
  fields: FluentFieldMap,
): Record<string, string> {
  return {
    [fields.name]: payload.name.trim(),
    [fields.contact]: payload.contact.trim(),
    [fields.area]: areaLabels[payload.area],
    [fields.task]: payload.task.trim(),
    [fields.sourcePage]: payload.sourcePage?.trim() || '',
  }
}