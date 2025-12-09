import type { HttpContext } from '@adonisjs/core/http'
import { createAlert } from '#alerts/actions/alerts/create_alert'
import { createAlertValidator } from '#alerts/validators/alerts/create_alert_validator'

export default class CreateAlertController {
  public async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAlertValidator)

    try {
      const alert = await createAlert(payload)
      return response.created({ data: alert })
    } catch (error) {
      if ((error as any).message === 'BAD_REQUEST') {
        return response.badRequest({
          message: 'Invalid data for external alert service',
          details: (error as any).details,
        })
      }

      console.error('Error while creating alert on external API:', error)
      return response.status(502).send({
        message: 'Failed to create alert on external service',
      })
    }
  }
}
