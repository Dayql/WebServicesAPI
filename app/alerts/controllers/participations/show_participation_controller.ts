import type { HttpContext } from '@adonisjs/core/http'
import { getParticipation } from '#alerts/actions/participations/get_participation'

export default class ShowParticipationController {
  public async show({ params, response }: HttpContext) {
    const participationId = params.id as string

    try {
      const participation = await getParticipation(participationId)

      if (!participation) {
        return response.notFound({ message: 'Participation not found' })
      }

      return response.ok({ data: participation })
    } catch (error) {
      console.error('Error while fetching participation from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch participation from external service',
      })
    }
  }
}
