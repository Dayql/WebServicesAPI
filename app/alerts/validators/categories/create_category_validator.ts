import vine from '@vinejs/vine'

export const createCategoryValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(1),
    description: vine.string().trim().optional(),
  })
)
