import type { HttpContext } from '@adonisjs/core/http'
import { deleteAlert } from '#alerts/actions/alerts/delete_alert'

export default class DeleteAlertController {
  public async destroy({ params, response }: HttpContext) {
    const alertId = params.id as string

    try {
      const deleted = await deleteAlert(alertId)

      if (!deleted) {
        return response.notFound({ message: 'Alert not found' })
      }

      return response.noContent()
    } catch (error) {
      console.error('Error while deleting alert on external API:', error)
      return response.status(502).send({
        message: 'Failed to delete alert on external service',
      })
    }
  }
}
