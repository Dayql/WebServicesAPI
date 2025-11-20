import env from '#start/env'

const BASE_URL = env.get('CITIZEN_ALERTS_BASE_URL')
const API_KEY = env.get('CITIZEN_ALERTS_API_KEY')

function buildHeaders() {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  }

  return headers
}

export async function deleteCategory(id: string) {
  const url = new URL(`/api/categories/${id}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'DELETE',
    headers: buildHeaders(),
  })

  if (res.status === 404) {
    return false
  }

  if (!res.ok) {
    throw new Error(`External API error (DELETE /api/categories/${id}): ${res.status}`)
  }

  return true
}
