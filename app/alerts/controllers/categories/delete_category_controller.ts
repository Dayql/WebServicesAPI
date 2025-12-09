import type { HttpContext } from '@adonisjs/core/http'
import { deleteCategory } from '#alerts/actions/categories/delete_category'

export default class DeleteCategoryController {
  public async destroy({ params, response }: HttpContext) {
    const categoryId = params.id as string

    try {
      const deleted = await deleteCategory(categoryId)

      if (!deleted) {
        return response.notFound({ message: 'Category not found' })
      }

      return response.noContent()
    } catch (error) {
      console.error('Error while deleting category on external API:', error)
      return response.status(502).send({
        message: 'Failed to delete category on external service',
      })
    }
  }
}
