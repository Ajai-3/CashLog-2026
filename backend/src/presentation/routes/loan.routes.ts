import { Router } from 'express'
import { LOAN_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { ILoanController } from '../interfaces/IResourceControllers.js'

export function createLoanRoutes(): Router {
  const router = Router()
  const _controller = container.get<ILoanController>(TYPES.ILoanController)

  router.post(LOAN_ROUTES.Root, _controller.createOne)
  router.patch(LOAN_ROUTES.ById, _controller.updateOne)
  router.post(LOAN_ROUTES.Payment, _controller.recordPayment)
  router.delete(LOAN_ROUTES.ById, _controller.deleteOne)

  return router
}
