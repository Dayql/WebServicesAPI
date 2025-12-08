import env from '#start/env'

const BASE_URL = env.get('PARKING_BASE_URL')
const API_KEY = env.get('PARKING_API_KEY')

function buildHeaders() {
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'X-API-Key': API_KEY,
  }

  return headers
}

export async function getPositionHistory(userId: number) {
  const url = new URL(`/api/v1/parking/${userId}/history`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: buildHeaders(),
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`External API error (GET /api/alerts/${userId}): ${res.status}`)
  }

  return await res.json()
}
