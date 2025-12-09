import type { HttpContext } from '@adonisjs/core/http'
import { deleteParticipation } from '#alerts/actions/participations/delete_participation'

export default class DeleteParticipationController {
  public async destroy({ params, response }: HttpContext) {
    const participationId = params.id as string

    try {
      const deleted = await deleteParticipation(participationId)

      if (!deleted) {
        return response.notFound({ message: 'Participation not found' })
      }

      return response.noContent()
    } catch (error) {
      console.error('Error while deleting participation on external API:', error)
      return response.status(502).send({
        message: 'Failed to delete participation on external service',
      })
    }
  }
}
