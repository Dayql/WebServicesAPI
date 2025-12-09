import vine from '@vinejs/vine'

export const updatePositionValidator = vine.compile(
  vine.object({
    address: vine.string().trim().optional(),
    note: vine.string().trim().optional(),
  })
)
