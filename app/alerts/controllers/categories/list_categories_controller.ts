import type { HttpContext } from '@adonisjs/core/http'
import { listCategories } from '#alerts/actions/categories/list_categories'

export default class ListCategoriesController {
  public async index({ request, response }: HttpContext) {
    try {
      const categories = await listCategories(request.qs())
      return response.ok({ data: categories })
    } catch (error) {
      console.error('Error while listing categories from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch categories from external service',
      })
    }
  }
}
