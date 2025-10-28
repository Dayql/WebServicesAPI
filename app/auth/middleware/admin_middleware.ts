import type { HttpContext } from '@adonisjs/core/http'
import { UserRole } from '#auth/enums/user_role'

export default class AdminMiddleware {
  public async handle({ auth, response }: HttpContext, next: () => Promise<void>) {

    if (!auth.user) {
      return response.unauthorized({ message: 'You must be logged in to access this resource.' })
    }


    if (auth.user.role !== UserRole.Admin) {
      return response.forbidden({ message: 'Access denied. Admins only.' })
    }
    await next()
  }
}
