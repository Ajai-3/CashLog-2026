import { Router } from 'express'
import { RECURRING_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IRecurringController } from '../interfaces/IResourceControllers.js'

export function createRecurringRoutes(): Router {
  const router = Router()
  const _controller = container.get<IRecurringController>(TYPES.IRecurringController)

  router.post(RECURRING_ROUTES.Root, _controller.createOne)
  router.delete(RECURRING_ROUTES.ById, _controller.deleteOne)
  router.patch(RECURRING_ROUTES.Toggle, _controller.toggleOne)

  return router
}
