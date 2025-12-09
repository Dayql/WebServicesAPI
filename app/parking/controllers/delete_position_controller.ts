import type { HttpContext } from '@adonisjs/core/http'
import { deletePosition } from '../actions/delete_position.js'

export default class DeletePositionController {
  public async destroy({ params, response, auth }: HttpContext) {
    const user = auth.user!
    const userId = user.id // Get user id from auth
    const parkingId = params.id as number

    try {
      const deleted = await deletePosition(userId, parkingId)

      if (!deleted) {
        return response.notFound({ message: 'Position not found' })
      }

      return response.noContent()
    } catch (error) {
      console.error('Error while deleting position on external API:', error)
      return response.status(502).send({
        message: 'Failed to delete position on external service',
      })
    }
  }
}
