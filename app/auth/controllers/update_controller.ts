import { updateUserValidator } from '#auth/validators/update_validator'
import { updateAction } from '#auth/actions/update_action'
import type { HttpContext } from '@adonisjs/core/http'

export default class UpdateController {
  public async update({ request, response, auth }: HttpContext) {

    const user = auth.user

    if (!user) {
      return response.unauthorized({ message: 'User not authenticated' })
    }
    const payload = await request.validateUsing(updateUserValidator)

    const updatedUser = await updateAction({ user, data: payload })

    return response.ok({
      message: 'Your profile has been updated successfully',
      user: updatedUser,
    })
  }
}
