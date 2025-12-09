import type { HttpContext } from '@adonisjs/core/http'
import { createPosition } from '../actions/create_position.js'
import { createPositionValidator } from '../validator/create_position_validator.js'

export default class CreatePositionController {
  public async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(createPositionValidator)
    const user = auth.user!
    const userId = user.id // Get user id from auth

    try {
      const position = await createPosition(userId, payload)
      return response.created({ data: position })
    } catch (error) {
      if ((error as any).message === 'BAD_REQUEST') {
        return response.badRequest({
          message: 'Invalid data for external parking service',
          details: (error as any).details,
        })
      }

      console.error('Error while creating position on external API:', error)
      return response.status(502).send({
        message: 'Failed to create position on external service',
      })
    }
  }
}
