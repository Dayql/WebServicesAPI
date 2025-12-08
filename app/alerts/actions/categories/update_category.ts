import env from '#start/env'

const BASE_URL = env.get('CITIZEN_ALERTS_BASE_URL')
const API_KEY = env.get('CITIZEN_ALERTS_API_KEY')

function buildHeaders() {
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_KEY}`,
  }

  return headers
}

export type UpdateCategoryPayload = {
  nom: string
  description?: string
}

export async function updateCategory(id: string, payload: UpdateCategoryPayload) {
  const url = new URL(`/api/categories/${id}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'PUT',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`External API error (PUT /api/categories/${id}): ${res.status}`)
  }

  return await res.json()
}
