import type { HttpContext } from '@adonisjs/core/http'
import { getAlert } from '#alerts/actions/alerts/get_alert'

export default class ShowAlertController {
  public async show({ params, response }: HttpContext) {
    const alertId = params.id as string

    if (Number.isNaN(alertId)) {
      return response.badRequest({ message: 'Invalid alert ID' })
    }

    try {
      const alert = await getAlert(alertId)

      if (!alert) {
        return response.notFound({ message: 'Alert not found' })
      }

      return response.ok({ data: alert })
    } catch (error) {
      console.error('Error while fetching alert from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch alert from external service',
      })
    }
  }
}
