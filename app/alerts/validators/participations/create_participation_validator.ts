import vine from '@vinejs/vine'

export const createParticipationValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(1),
    message: vine.string().trim().optional(),
    alerteId: vine.number().positive(),
  })
)
