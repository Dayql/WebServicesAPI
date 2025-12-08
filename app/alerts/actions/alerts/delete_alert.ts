import env from '#start/env'

const BASE_URL = env.get('ALERTES_API_BASE_URL')
const API_KEY = env.get('ALERTES_API_KEY')

function buildHeaders() {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  }

  return headers
}

export async function deleteAlert(id: string) {
  const url = new URL(`/api/alerts/${id}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'DELETE',
    headers: buildHeaders(),
  })

  if (res.status === 404) {
    return false
  }

  if (!res.ok) {
    throw new Error(`External API error (DELETE /api/alerts/${id}): ${res.status}`)
  }

  return true
}
