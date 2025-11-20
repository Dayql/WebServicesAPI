import type { HttpContext } from '@adonisjs/core/http'
import { updateAlert } from '#alerts/actions/alerts/update_alert'
import { createAlertValidator } from '#alerts/validators/alerts/create_alert_validator'

export default class UpdateAlertController {
  public async update({ params, request, response }: HttpContext) {
    const alertId = params.id as string

    const payload = await request.validateUsing(createAlertValidator)

    try {
      const updated = await updateAlert(alertId, payload)

      if (!updated) {
        return response.notFound({ message: 'Alert not found' })
      }

      return response.ok({ data: updated })
    } catch (error) {
      console.error('Error while updating alert on external API:', error)
      return response.status(502).send({
        message: 'Failed to update alert on external service',
      })
    }
  }
}
