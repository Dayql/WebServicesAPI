import vine from '@vinejs/vine'

export const createAlertValidator = vine.compile(
  vine.object({
    userId: vine.number().positive(),
    titre: vine.string().trim().minLength(1),
    description: vine.string().trim().minLength(1),
    statut: vine.enum(['ouverte', 'en_cours', 'resolue'] as const),
    intensite: vine.string().trim().minLength(1),
    latitude: vine.number(),
    longitude: vine.number(),
    categorieId: vine.number().positive(),
    medias: vine.array(vine.any()).optional(),
  })
)
