import env from '#start/env'

const BASE_URL = env.get('PARKING_BASE_URL')
const API_KEY = env.get('PARKING_API_KEY')

function buildHeaders() {
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  }

  return headers
}

export type CreatePositionPayload = {
  latitude: number
  longitude: number
  address: string
  note: string
}

export async function createPosition(userId: number, payload: CreatePositionPayload) {
  const url = new URL(`/api/v1/parking/${userId}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })

  if (res.status === 400) {
    // Données invalides côté webservice externe
    const body = await res.json().catch(() => null)
    const error = new Error('BAD_REQUEST')
    ;(error as any).details = body
    throw error
  }

  if (!res.ok) {
    throw new Error(`External API error (POST /api/v1/parking): ${res.status}`)
  }

  return await res.json()
}
