import { Router } from 'express'
import { CATEGORY_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { ICategoryController } from '../interfaces/IResourceControllers.js'

export function createCategoryRoutes(): Router {
  const router = Router()
  const _controller = container.get<ICategoryController>(TYPES.ICategoryController)

  router.post(CATEGORY_ROUTES.Root, _controller.createOne)
  router.delete(CATEGORY_ROUTES.ById, _controller.deleteOne)

  return router
}
