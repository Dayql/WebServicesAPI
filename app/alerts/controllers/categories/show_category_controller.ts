import type { HttpContext } from '@adonisjs/core/http'
import { getCategory } from '#alerts/actions/categories/get_category'

export default class ShowCategoryController {
  public async show({ params, response }: HttpContext) {
    const categoryId = params.id as string

    try {
      const category = await getCategory(categoryId)

      if (!category) {
        return response.notFound({ message: 'Category not found' })
      }

      return response.ok({ data: category })
    } catch (error) {
      console.error('Error while fetching category from external API:', error)
      return response.status(502).send({
        message: 'Failed to fetch category from external service',
      })
    }
  }
}
