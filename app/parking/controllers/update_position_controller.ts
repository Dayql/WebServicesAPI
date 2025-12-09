import type { HttpContext } from '@adonisjs/core/http'
import { updatePositionValidator } from '../validator/update_position_validator.js'
import { updatePosition } from '../actions/update_position.js'

export default class UpdatePositionController {
  public async update({ params, request, response, auth }: HttpContext) {
    const user = auth.user!
    const userId = user.id // Get user id from auth
    const parkingId = params.id as number

    const payload = await request.validateUsing(updatePositionValidator)

    try {
      const updated = await updatePosition(userId, parkingId, payload)

      if (!updated) {
        return response.notFound({ message: 'Position not found' })
      }

      return response.ok({ data: updated })
    } catch (error) {
      console.error('Error while updating position on external API:', error)
      return response.status(502).send({
        message: 'Failed to update position on external service',
      })
    }
  }
}
