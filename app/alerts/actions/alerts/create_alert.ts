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

export type CreateAlertPayload = {
  userId: number
  titre: string
  description: string
  statut: 'ouverte' | 'en_cours' | 'resolue'
  intensite: string
  latitude: number
  longitude: number
  categorieId: number
  medias?: unknown[]
}

export async function createAlert(payload: CreateAlertPayload) {
  const url = new URL('/api/alerts', BASE_URL)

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
    throw new Error(`External API error (POST /api/alerts): ${res.status}`)
  }

  return await res.json()
}
