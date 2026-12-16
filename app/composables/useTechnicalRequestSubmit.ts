import type { FormSubmitResponse, TechnicalRequestPayload } from '~/types/forms'

export function useTechnicalRequestSubmit(): {
  submit: (payload: TechnicalRequestPayload) => Promise<FormSubmitResponse>
  pending: Ref<boolean>
  error: Ref<string | null>
  success: Ref<string | null>
} {
  const pending = ref(false)
  const error = ref<string | null>(null)
  const success = ref<string | null>(null)

  async function submit(payload: TechnicalRequestPayload): Promise<FormSubmitResponse> {
    pending.value = true
    error.value = null
    success.value = null

    try {
      const result = await $fetch<FormSubmitResponse>('/api/forms/technical-request', {
        method: 'POST',
        body: payload,
      })

      if (result.ok) {
        success.value = result.message
      } else {
        error.value = result.message
      }

      return result
    } catch (e: unknown) {
      const fetchError = e as { statusMessage?: string, data?: { fieldErrors?: Record<string, string> } }
      error.value = fetchError.statusMessage || 'Не удалось отправить запрос.'
      return { ok: false, message: error.value, fieldErrors: fetchError.data?.fieldErrors }
    } finally {
      pending.value = false
    }
  }

  return { submit, pending, error, success }
}