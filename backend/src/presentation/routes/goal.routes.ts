import { Router } from 'express'
import { GOAL_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IGoalController } from '../interfaces/IResourceControllers.js'

export function createGoalRoutes(): Router {
  const router = Router()
  const _controller = container.get<IGoalController>(TYPES.IGoalController)

  router.post(GOAL_ROUTES.Root, _controller.createOne)
  router.patch(GOAL_ROUTES.Update, _controller.updateOne)
  router.delete(GOAL_ROUTES.ById, _controller.deleteOne)
  router.patch(GOAL_ROUTES.Amount, _controller.updateAmount)

  return router
}
