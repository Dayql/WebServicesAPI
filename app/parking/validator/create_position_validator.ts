import vine from '@vinejs/vine'

export const createPositionValidator = vine.compile(
  vine.object({
    latitude: vine.number(),
    longitude: vine.number(),
    address: vine.string().trim(),
    note: vine.string().trim(),
  })
)
