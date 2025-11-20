import type { HttpContext } from '@adonisjs/core/http'
import { updateCategory } from '#alerts/actions/categories/update_category'
import { updateCategoryValidator } from '#alerts/validators/categories/update_category_validator'

export default class UpdateCategoryController {
  public async update({ params, request, response }: HttpContext) {
    const categoryId = params.id as string
    const payload = await request.validateUsing(updateCategoryValidator)

    try {
      const updated = await updateCategory(categoryId, payload)

      if (!updated) {
        return response.notFound({ message: 'Category not found' })
      }

      return response.ok({ data: updated })
    } catch (error) {
      console.error('Error while updating category on external API:', error)
      return response.status(502).send({
        message: 'Failed to update category on external service',
      })
    }
  }
}
