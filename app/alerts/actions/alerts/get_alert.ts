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

export async function getAlert(id: string) {
  const url = new URL(`/api/alerts/${id}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: buildHeaders(),
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`External API error (GET /api/alerts/${id}): ${res.status}`)
  }

  return await res.json()
}
