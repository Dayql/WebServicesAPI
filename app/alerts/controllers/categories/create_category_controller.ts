import type { HttpContext } from '@adonisjs/core/http'
import { createCategory } from '#alerts/actions/categories/create_category'
import { createCategoryValidator } from '#alerts/validators/categories/create_category_validator'

export default class CreateCategoryController {
  public async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createCategoryValidator)

    try {
      const category = await createCategory(payload)
      return response.created({ data: category })
    } catch (error) {
      if ((error as any).message === 'BAD_REQUEST') {
        return response.badRequest({
          message: 'Invalid data for external category service',
          details: (error as any).details,
        })
      }

      console.error('Error while creating category on external API:', error)
      return response.status(502).send({
        message: 'Failed to create category on external service',
      })
    }
  }
}
