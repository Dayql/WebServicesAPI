import type { HttpContext } from '@adonisjs/core/http'
import User from '#auth/models/user'
import RefreshToken from '#auth/models/refresh_token'
import string from '@adonisjs/core/helpers/string'
import { DateTime } from 'luxon'

export default class GoogleAuthController {
  public async redirect({ ally, response }: HttpContext) {
    const url = await ally.use('google').stateless().redirectUrl()
    return response.ok({ url })
  }

  public async callback({ ally, response }: HttpContext) {
    const provider = ally.use('google').stateless()

    if (provider.accessDenied()) {
      return response.forbidden({
        message: 'Access denied by Google',
        code: 'E_GOOGLE_ACCESS_DENIED',
      })
    }

    if (provider.hasError()) {
      return response.badRequest({
        message: 'Google authentication error',
        error: provider.getError(),
      })
    }

    const { token } = await provider.accessToken()
    const googleUser = await provider.userFromToken(token)

    if (!googleUser.email) {
      return response.badRequest({
        message: 'Google account has no email',
        code: 'E_GOOGLE_NO_EMAIL',
      })
    }

    let user = await User.findBy('email', googleUser.email)

    if (!user) {
      const randomPassword = string.generateRandom(32)

      user = await User.create({
        email: googleUser.email,
        username: googleUser.nickName || googleUser.name || googleUser.email,
        password: randomPassword,
        googleId: googleUser.id,
      })
    }

    const accessToken = await User.accessTokens.create(user, ['*'], {
      expiresIn: '15 minutes',
    })

    const refreshTokenValue = string.generateRandom(64)

    await RefreshToken.create({
      userId: user.id,
      token: refreshTokenValue,
      expiresAt: DateTime.now().plus({ days: 30 }),
    })

    return response.ok({
      message: 'Login successful',
      token: {
        accessToken: accessToken.value!.release(),
        refreshToken: refreshTokenValue,
        user,
      },
    })
  }
}
