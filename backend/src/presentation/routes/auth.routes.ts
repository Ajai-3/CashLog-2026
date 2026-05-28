import { Router } from 'express'
import { AUTH_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IAuthController } from '../interfaces/IAuthController.js'

export function createAuthRoutes(): Router {
  const router = Router()
  const _authController = container.get<IAuthController>(TYPES.IAuthController)

  router.post(AUTH_ROUTES.Register, _authController.register)
  router.post(AUTH_ROUTES.Login, _authController.login)

  return router
}

export function createAuthProtectedRoutes(): Router {
  const router = Router()
  const _authController = container.get<IAuthController>(TYPES.IAuthController)

  router.get(AUTH_ROUTES.Me, _authController.me)
  router.patch(AUTH_ROUTES.ProfileName, _authController.updateName)
  router.patch(AUTH_ROUTES.ProfileEmail, _authController.updateEmail)
  router.patch(AUTH_ROUTES.ProfilePassword, _authController.updatePassword)
  router.delete(AUTH_ROUTES.DeleteAccount, _authController.deleteAccount)

  return router
}
