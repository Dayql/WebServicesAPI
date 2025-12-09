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

export type UpdateAlertPayload = {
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

export async function updateAlert(id: string, payload: UpdateAlertPayload) {
  const url = new URL(`/api/alerts/${id}`, BASE_URL)

  const res = await fetch(url.toString(), {
    method: 'PUT',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`External API error (PUT /api/alerts/${id}): ${res.status}`)
  }

  return await res.json()
}
