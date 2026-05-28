import { Router } from 'express'
import { TRANSACTION_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { ITransactionController } from '../interfaces/ITransactionController.js'

export function createTransactionRoutes(): Router {
  const router = Router()
  const _controller = container.get<ITransactionController>(TYPES.ITransactionController)

  router.post(TRANSACTION_ROUTES.Root, _controller.createOne)
  router.delete(TRANSACTION_ROUTES.ById, _controller.deleteOne)

  return router
}
