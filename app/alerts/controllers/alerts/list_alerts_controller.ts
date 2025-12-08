import type { HttpContext } from '@adonisjs/core/http'
import { listAlerts } from '#alerts/actions/alerts/list_alerts'

export default class ListAlertsController {
  public async index({ request, response }: HttpContext) {
    try {
      const alerts = await listAlerts(request.qs())
      return response.ok({ data: alerts })
    } catch (error) {
      console.error('Error while listing alerts from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch alerts from external service',
      })
    }
  }
}
