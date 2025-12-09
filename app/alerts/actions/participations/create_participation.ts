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

export type CreateParticipationPayload = {
  nom: string
  message?: string
  alerteId: number
}

export async function createParticipation(payload: CreateParticipationPayload) {
  const url = new URL('/api/participations', BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })

  if (res.status === 400) {
    const body = await res.json().catch(() => null)
    const error = new Error('BAD_REQUEST')
    ;(error as any).details = body
    throw error
  }

  if (!res.ok) {
    throw new Error(`External API error (POST /api/participations): ${res.status}`)
  }

  return await res.json()
}
