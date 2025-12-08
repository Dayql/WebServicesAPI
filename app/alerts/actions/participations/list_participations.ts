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

export async function listParticipations(qs?: Record<string, unknown>) {
  const url = new URL('/api/participations', BASE_URL)

  if (qs) {
    Object.entries(qs).forEach(([key, value]) => {
      if (value === undefined || value === null) return
      url.searchParams.set(key, String(value))
    })
  }

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: buildHeaders(),
  })

  if (!res.ok) {
    throw new Error(`External API error (GET /api/participations): ${res.status}`)
  }

  return await res.json()
}
