import { Router } from 'express'
import { BILL_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IBillController } from '../interfaces/IResourceControllers.js'

export function createBillRoutes(): Router {
  const router = Router()
  const _controller = container.get<IBillController>(TYPES.IBillController)

  router.post(BILL_ROUTES.Root, _controller.createOne)
  router.patch(BILL_ROUTES.Update, _controller.updateOne)
  router.delete(BILL_ROUTES.ById, _controller.deleteOne)

  return router
}
