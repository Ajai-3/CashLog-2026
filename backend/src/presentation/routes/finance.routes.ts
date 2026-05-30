import { Router } from 'express'
import { FINANCE_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IFinanceController } from '../interfaces/IFinanceController.js'

export function createFinanceRoutes(): Router {
  const router = Router()
  const _financeController = container.get<IFinanceController>(TYPES.IFinanceController)

  router.get(FINANCE_ROUTES.Workspace, _financeController.getWorkspace)

  return router
}
