import type { HttpContext } from '@adonisjs/core/http'
import { getPositionHistory } from '../actions/get_position_history.js'

export default class ShowPositionHistoryController {
  public async show({ response, auth }: HttpContext) {
    const user = auth.user!
    const userId = user.id // Get user id from auth

    if (Number.isNaN(userId)) {
      return response.badRequest({ message: 'Invalid user ID' })
    }

    try {
      const position = await getPositionHistory(userId)

      if (!position) {
        return response.notFound({ message: 'Position history not found' })
      }

      return response.ok({ data: position })
    } catch (error) {
      console.error('Error while fetching alert from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch alert from external service',
      })
    }
  }
}
