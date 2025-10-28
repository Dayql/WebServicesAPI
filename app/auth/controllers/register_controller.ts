import { registerValidator } from '#auth/validators/register_validator'
import { registerAction } from '#auth/actions/register_action'
import { HttpContext } from '@adonisjs/core/http'

export default class RegisterController {
  public async store({ request, response }: HttpContext) {

    const payload = await request.validateUsing(registerValidator)

    const user = await registerAction(payload)

    return response.created({
      message: 'User successfully registered',
      user,
    })
  }
}
