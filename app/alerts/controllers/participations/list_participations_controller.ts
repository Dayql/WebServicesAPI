import type { HttpContext } from '@adonisjs/core/http'
import { listParticipations } from '#alerts/actions/participations/list_participations'

export default class ListParticipationsController {
  public async index({ request, response }: HttpContext) {
    try {
      const participations = await listParticipations(request.qs())
      return response.ok({ data: participations })
    } catch (error) {
      console.error('Error while listing participations from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch participations from external service',
      })
    }
  }
}
