import vine from '@vinejs/vine'

export const updateCategoryValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(1),
    description: vine.string().trim().optional(),
  })
)
