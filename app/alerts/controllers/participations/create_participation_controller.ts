import type { HttpContext } from '@adonisjs/core/http'
import { createParticipation } from '#alerts/actions/participations/create_participation'
import { createParticipationValidator } from '#alerts/validators/participations/create_participation_validator'

export default class CreateParticipationController {
  public async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createParticipationValidator)

    try {
      const participation = await createParticipation(payload)
      return response.created({ data: participation })
    } catch (error) {
      if ((error as any).message === 'BAD_REQUEST') {
        return response.badRequest({
          message: 'Invalid data for external participation service',
          details: (error as any).details,
        })
      }

      console.error('Error while creating participation on external API:', error)
      return response.status(502).send({
        message: 'Failed to create participation on external service',
      })
    }
  }
}
