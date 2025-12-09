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

export type UpdatePositionPayload = {
  address?: string
  note?: string
}

export async function updatePosition(
  userId: number,
  parkingId: number,
  payload: UpdatePositionPayload
) {
  const url = new URL(`/api/v1/parking/${userId}/${parkingId}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'PATCH',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(
      `External API error (PUT /api/v1/parking/${userId}/${parkingId}): ${res.status} headers: ${JSON.stringify(buildHeaders())}, body: ${JSON.stringify(payload)}`
    )
  }

  return await res.json()
}
